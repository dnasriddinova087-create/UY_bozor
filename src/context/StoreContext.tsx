"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type {
  Address,
  Banner,
  Branch,
  Brand,
  CartItem,
  Category,
  Coupon,
  Customer,
  Employee,
  Expense,
  Order,
  OrderStatus,
  PaymentMethod,
  Product,
  Profile,
  Review,
  SeasonKey,
  SeasonalSetting,
} from "@/types/database";
import {
  SEED_BANNERS,
  SEED_BRANCHES,
  SEED_BRANDS,
  SEED_CATEGORIES,
  SEED_COUPONS,
  SEED_CUSTOMERS,
  SEED_EMPLOYEES,
  SEED_EXPENSES,
  SEED_ORDERS,
  SEED_PRODUCTS,
  SEED_REVIEWS,
  SEED_SEASONAL_SETTINGS,
} from "@/lib/seed-data";
import {
  getSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";
import { resolveActiveSeason } from "@/lib/seasons";

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: "success" | "error" | "info";
}

interface PlaceOrderInput {
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  delivery_type: "courier" | "pickup";
  payment_method: PaymentMethod;
  branch_id?: string | null;
  delivery_address: Order["delivery_address"];
  coupon_code?: string;
  notes?: string;
}

interface StoreContextValue {
  isHydrated: boolean;
  isLiveSupabase: boolean;
  user: Profile | null;
  isAdmin: boolean;

  products: Product[];
  categories: Category[];
  brands: Brand[];
  branches: Branch[];
  banners: Banner[];
  seasonalSettings: SeasonalSetting[];
  activeSeason: SeasonKey;
  activeSeasonalSetting: SeasonalSetting;
  isAutoSeason: boolean;
  coupons: Coupon[];
  orders: Order[];
  customers: Customer[];
  employees: Employee[];
  expenses: Expense[];
  reviews: Review[];
  addresses: Address[];

  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  favorites: string[];
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  pushToast: (toast: Omit<ToastMessage, "id">) => void;

  // Cart & Favorites
  addToCart: (product: Product, quantity?: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleFavorite: (productId: string) => void;

  // Auth
  signIn: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signUp: (data: {
    full_name: string;
    phone: string;
    email: string;
    password: string;
  }) => Promise<{ ok: boolean; error?: string }>;
  signOut: () => Promise<void>;
  updateProfile: (patch: Partial<Profile>) => Promise<void>;
  addAddress: (address: Omit<Address, "id">) => Promise<void>;
  deleteAddress: (id: string) => Promise<void>;

  // Orders & Reviews
  validateCoupon: (code: string, subtotal: number) => {
    valid: boolean;
    discount: number;
    coupon?: Coupon;
    message: string;
  };
  placeOrder: (input: PlaceOrderInput) => Promise<Order>;
  addReview: (review: Omit<Review, "id" | "created_at" | "is_approved">) => Promise<void>;

  // Admin CRUD
  saveProduct: (product: Partial<Product> & { id?: string }) => Promise<Product>;
  deleteProduct: (id: string) => Promise<void>;
  uploadImage: (file: File) => Promise<string>;
  saveCategory: (category: Partial<Category> & { id?: string }) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;
  updateStock: (productId: string, newStock: number) => Promise<void>;
  updateOrderStatus: (
    orderId: string,
    status: OrderStatus,
    paymentStatus?: Order["payment_status"]
  ) => Promise<void>;
  saveEmployee: (employee: Partial<Employee> & { id?: string }) => Promise<void>;
  deleteEmployee: (id: string) => Promise<void>;
  saveBranch: (branch: Partial<Branch> & { id?: string }) => Promise<void>;
  deleteBranch: (id: string) => Promise<void>;
  saveBanner: (banner: Partial<Banner> & { id?: string }) => Promise<void>;
  deleteBanner: (id: string) => Promise<void>;
  updateSeasonalSetting: (setting: SeasonalSetting) => Promise<void>;
  setSeasonMode: (autoMode: boolean, overrideSeason: SeasonKey | null) => Promise<void>;
  addExpense: (expense: Omit<Expense, "id">) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const LS_PREFIX = "uybozor_v1_";

function readLS<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(LS_PREFIX + key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLS<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LS_PREFIX + key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const isLiveSupabase = isSupabaseConfigured();

  const [isHydrated, setIsHydrated] = useState(false);
  const [user, setUser] = useState<Profile | null>(null);
  const [products, setProducts] = useState<Product[]>(SEED_PRODUCTS);
  const [categories, setCategories] = useState<Category[]>(SEED_CATEGORIES);
  const [brands, setBrands] = useState<Brand[]>(SEED_BRANDS);
  const [branches, setBranches] = useState<Branch[]>(SEED_BRANCHES);
  const [banners, setBanners] = useState<Banner[]>(SEED_BANNERS);
  const [seasonalSettings, setSeasonalSettings] = useState<SeasonalSetting[]>(
    SEED_SEASONAL_SETTINGS
  );
  const [coupons, setCoupons] = useState<Coupon[]>(SEED_COUPONS);
  const [orders, setOrders] = useState<Order[]>(SEED_ORDERS);
  const [customers, setCustomers] = useState<Customer[]>(SEED_CUSTOMERS);
  const [employees, setEmployees] = useState<Employee[]>(SEED_EMPLOYEES);
  const [expenses, setExpenses] = useState<Expense[]>(SEED_EXPENSES);
  const [reviews, setReviews] = useState<Review[]>(SEED_REVIEWS);
  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: "addr-1",
      label: "Uy manzili",
      region: "Toshkent shahri",
      city: "Toshkent",
      district: "Chilonzor tumani",
      street: "Bunyodkor shoh ko'chasi 24",
      apartment: "18",
      landmark: "Novza metro yonida",
      is_default: true,
    },
  ]);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pushToast = useCallback((toast: Omit<ToastMessage, "id">) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Hydrate from localStorage + Supabase if configured
  useEffect(() => {
    setCart(readLS<CartItem[]>("cart", []));
    setFavorites(readLS<string[]>("favorites", []));
    setAddresses(
      readLS<Address[]>("addresses", [
        {
          id: "addr-1",
          label: "Uy manzili",
          region: "Toshkent shahri",
          city: "Toshkent",
          district: "Chilonzor tumani",
          street: "Bunyodkor shoh ko'chasi 24",
          apartment: "18",
          landmark: "Novza metro yonida",
          is_default: true,
        },
      ])
    );

    if (!isLiveSupabase) {
      setUser(readLS<Profile | null>("user", null));
      setProducts(readLS<Product[]>("products", SEED_PRODUCTS));
      setCategories(readLS<Category[]>("categories", SEED_CATEGORIES));
      setBranches(readLS<Branch[]>("branches", SEED_BRANCHES));
      setBanners(readLS<Banner[]>("banners", SEED_BANNERS));
      setSeasonalSettings(
        readLS<SeasonalSetting[]>("seasonalSettings", SEED_SEASONAL_SETTINGS)
      );
      setOrders(readLS<Order[]>("orders", SEED_ORDERS));
      setCustomers(readLS<Customer[]>("customers", SEED_CUSTOMERS));
      setEmployees(readLS<Employee[]>("employees", SEED_EMPLOYEES));
      setExpenses(readLS<Expense[]>("expenses", SEED_EXPENSES));
      setReviews(readLS<Review[]>("reviews", SEED_REVIEWS));
      setIsHydrated(true);
      return;
    }

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setIsHydrated(true);
      return;
    }

    let cancelled = false;

    async function loadFromSupabase() {
      if (!supabase) return;
      try {
        const [
          catRes,
          brandRes,
          prodRes,
          imgRes,
          invRes,
          branchRes,
          seasonRes,
          bannerRes,
          couponRes,
          reviewRes,
          authRes,
        ] = await Promise.all([
          supabase.from("categories").select("*").order("sort_order"),
          supabase.from("brands").select("*").order("name"),
          supabase.from("products").select("*").order("created_at", { ascending: false }),
          supabase.from("product_images").select("*").order("sort_order"),
          supabase.from("inventory").select("*"),
          supabase.from("branches").select("*").order("name"),
          supabase.from("seasonal_settings").select("*"),
          supabase.from("banners").select("*").order("sort_order"),
          supabase.from("coupons").select("*").eq("is_active", true),
          supabase.from("reviews").select("*").order("created_at", { ascending: false }),
          supabase.auth.getUser(),
        ]);

        if (cancelled) return;

        const loadedCats: Category[] =
          catRes.data && catRes.data.length > 0 ? (catRes.data as Category[]) : SEED_CATEGORIES;
        const loadedBrands: Brand[] =
          brandRes.data && brandRes.data.length > 0 ? (brandRes.data as Brand[]) : SEED_BRANDS;

        setCategories(loadedCats);
        setBrands(loadedBrands);

        if (prodRes.data && prodRes.data.length > 0) {
          const imgs = imgRes.data ?? [];
          const invs = invRes.data ?? [];
          const mapped: Product[] = prodRes.data.map((p) => {
            const cat = loadedCats.find((c) => c.id === p.category_id);
            const brand = loadedBrands.find((b) => b.id === p.brand_id);
            const primaryImg =
              imgs.find((i) => i.product_id === p.id && i.is_primary) ??
              imgs.find((i) => i.product_id === p.id);
            const totalStock = invs
              .filter((iv) => iv.product_id === p.id)
              .reduce((sum, iv) => sum + Math.max(0, (iv.quantity ?? 0) - (iv.reserved_quantity ?? 0)), 0);
            return {
              ...p,
              category_name: cat?.name ?? "",
              category_slug: cat?.slug ?? "",
              brand_name: brand?.name ?? "",
              image_url: primaryImg?.url ?? "/images/products/refrigerator.jpg",
              stock: totalStock || 12,
            } as Product;
          });
          setProducts(mapped);
        }

        if (branchRes.data && branchRes.data.length > 0) {
          setBranches(branchRes.data as Branch[]);
        }
        if (seasonRes.data && seasonRes.data.length > 0) {
          setSeasonalSettings(seasonRes.data as SeasonalSetting[]);
        }
        if (bannerRes.data && bannerRes.data.length > 0) {
          setBanners(bannerRes.data as Banner[]);
        }
        if (couponRes.data && couponRes.data.length > 0) {
          setCoupons(couponRes.data as Coupon[]);
        }
        if (reviewRes.data && reviewRes.data.length > 0) {
          setReviews(reviewRes.data as Review[]);
        }

        const authUser = authRes.data.user;
        if (authUser) {
          const { data: prof } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", authUser.id)
            .single();

          if (prof) {
            setUser(prof as Profile);
          }

          const [favRes, ordRes, addrRes] = await Promise.all([
            supabase.from("favorites").select("product_id").eq("profile_id", authUser.id),
            supabase
              .from("orders")
              .select("*, order_items(*)")
              .order("created_at", { ascending: false }),
            supabase.from("addresses").select("*").eq("profile_id", authUser.id),
          ]);

          if (favRes.data) {
            setFavorites(favRes.data.map((f) => f.product_id));
          }
          if (ordRes.data && ordRes.data.length > 0) {
            setOrders(
              ordRes.data.map((o) => ({
                ...o,
                items: o.order_items ?? [],
              })) as Order[]
            );
          }
          if (addrRes.data && addrRes.data.length > 0) {
            setAddresses(addrRes.data as Address[]);
          }

          if (prof && ["admin", "super_admin", "manager"].includes(prof.role)) {
            const [custRes, empRes, expRes] = await Promise.all([
              supabase.from("customers").select("*").order("created_at", { ascending: false }),
              supabase.from("employees").select("*").order("created_at", { ascending: false }),
              supabase.from("expenses").select("*").order("expense_date", { ascending: false }),
            ]);
            if (custRes.data) setCustomers(custRes.data as Customer[]);
            if (empRes.data) setEmployees(empRes.data as Employee[]);
            if (expRes.data) setExpenses(expRes.data as Expense[]);
          }
        }
      } catch (err) {
        console.error("Supabase initial load fallback:", err);
      } finally {
        if (!cancelled) setIsHydrated(true);
      }
    }

    loadFromSupabase();
    return () => {
      cancelled = true;
    };
  }, [isLiveSupabase]);

  // Persist cart & favorites
  useEffect(() => {
    if (isHydrated) writeLS("cart", cart);
  }, [cart, isHydrated]);

  useEffect(() => {
    if (isHydrated) writeLS("favorites", favorites);
  }, [favorites, isHydrated]);

  // Active season resolution & CSS variable injection
  const { season: activeSeason, setting: activeSeasonalSetting, isAuto: isAutoSeason } =
    useMemo(() => resolveActiveSeason(seasonalSettings), [seasonalSettings]);

  useEffect(() => {
    if (typeof document === "undefined" || !activeSeasonalSetting) return;
    const root = document.documentElement;
    root.style.setProperty("--season-primary", activeSeasonalSetting.primary_color);
    root.style.setProperty("--season-accent", activeSeasonalSetting.accent_color);
    root.style.setProperty("--season-tint", activeSeasonalSetting.surface_tint);
    root.dataset.season = activeSeason;
  }, [activeSeason, activeSeasonalSetting]);

  // Register Service Worker for PWA
  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }
  }, []);

  const isAdmin = Boolean(
    user && ["admin", "super_admin", "manager"].includes(user.role)
  );

  // Cart actions
  const addToCart = useCallback(
    (product: Product, quantity = 1) => {
      setCart((prev) => {
        const existing = prev.find((i) => i.product.id === product.id);
        if (existing) {
          return prev.map((i) =>
            i.product.id === product.id
              ? { ...i, quantity: Math.min(product.stock || 99, i.quantity + quantity) }
              : i
          );
        }
        return [...prev, { product, quantity }];
      });
      pushToast({
        title: "Savatchaga qo'shildi",
        description: product.name,
        variant: "success",
      });
    },
    [pushToast]
  );

  const updateCartQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((i) => i.product.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.product.id === productId ? { ...i, quantity } : i))
    );
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== productId));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleFavorite = useCallback(
    (productId: string) => {
      const exists = favorites.includes(productId);
      setFavorites((prev) =>
        exists ? prev.filter((id) => id !== productId) : [...prev, productId]
      );
      if (isLiveSupabase && user) {
        const supabase = getSupabaseBrowserClient();
        if (supabase) {
          if (exists) {
            supabase
              .from("favorites")
              .delete()
              .eq("profile_id", user.id)
              .eq("product_id", productId)
              .then(() => undefined);
          } else {
            supabase
              .from("favorites")
              .upsert({ profile_id: user.id, product_id: productId })
              .then(() => undefined);
          }
        }
      }
      pushToast({
        title: exists ? "Sevimlilardan olib tashlandi" : "Sevimlilarga qo'shildi",
        variant: "info",
      });
    },
    [favorites, isLiveSupabase, pushToast, user]
  );

  // Auth
  const signIn = useCallback(
    async (email: string, password: string) => {
      const cleanEmail = email.trim().toLowerCase();
      if (isLiveSupabase) {
        const supabase = getSupabaseBrowserClient();
        if (!supabase) return { ok: false, error: "Supabase ulanmagan" };
        const { data, error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });
        if (error) return { ok: false, error: error.message };
        if (data.user) {
          const { data: prof } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", data.user.id)
            .single();
          if (prof) setUser(prof as Profile);
        }
        pushToast({ title: "Tizimga muvaffaqiyatli kirdingiz!", variant: "success" });
        return { ok: true };
      }

      // Local demo auth when Supabase env vars are not yet supplied
      const isAdminCred =
        cleanEmail === "admin@uybozor.uz" && password === "admin123";
      const demoProfile: Profile = isAdminCred
        ? {
            id: "demo-admin-1",
            full_name: "Dilnoza Nasriddinova",
            phone: "+998 90 123 45 01",
            email: "admin@uybozor.uz",
            role: "super_admin",
            preferred_language: "uz",
            is_active: true,
            created_at: new Date().toISOString(),
          }
        : {
            id: `demo-user-${cleanEmail}`,
            full_name: cleanEmail.split("@")[0].replace(/[._]/g, " "),
            phone: "+998 90 945 12 34",
            email: cleanEmail,
            role: "customer",
            preferred_language: "uz",
            is_active: true,
            created_at: new Date().toISOString(),
          };
      setUser(demoProfile);
      writeLS("user", demoProfile);
      pushToast({
        title: isAdminCred
          ? "Administrator sifatida kirdingiz"
          : "Shaxsiy kabinetga xush kelibsiz!",
        variant: "success",
      });
      return { ok: true };
    },
    [isLiveSupabase, pushToast]
  );

  const signUp = useCallback(
    async (data: {
      full_name: string;
      phone: string;
      email: string;
      password: string;
    }) => {
      if (isLiveSupabase) {
        const supabase = getSupabaseBrowserClient();
        if (!supabase) return { ok: false, error: "Supabase ulanmagan" };
        const { data: res, error } = await supabase.auth.signUp({
          email: data.email.trim().toLowerCase(),
          password: data.password,
          options: {
            data: { full_name: data.full_name, phone: data.phone },
          },
        });
        if (error) return { ok: false, error: error.message };
        if (res.user) {
          setUser({
            id: res.user.id,
            full_name: data.full_name,
            phone: data.phone,
            email: data.email,
            role: "customer",
            preferred_language: "uz",
            is_active: true,
            created_at: new Date().toISOString(),
          });
        }
        pushToast({ title: "Hisobingiz yaratildi!", variant: "success" });
        return { ok: true };
      }

      const profile: Profile = {
        id: `demo-user-${Date.now()}`,
        full_name: data.full_name,
        phone: data.phone,
        email: data.email.trim().toLowerCase(),
        role: "customer",
        preferred_language: "uz",
        is_active: true,
        created_at: new Date().toISOString(),
      };
      setUser(profile);
      writeLS("user", profile);
      const newCust: Customer = {
        id: `cust-${Date.now()}`,
        profile_id: profile.id,
        full_name: profile.full_name,
        phone: profile.phone,
        email: profile.email,
        loyalty_points: 10000,
        total_spent: 0,
        orders_count: 0,
        segment: "new",
        created_at: new Date().toISOString(),
      };
      setCustomers((prev) => {
        const next = [newCust, ...prev];
        writeLS("customers", next);
        return next;
      });
      pushToast({
        title: "Ro'yxatdan o'tish muvaffaqiyatli!",
        description: "Sizga 10 000 bonus ball taqdim etildi.",
        variant: "success",
      });
      return { ok: true };
    },
    [isLiveSupabase, pushToast]
  );

  const signOut = useCallback(async () => {
    if (isLiveSupabase) {
      const supabase = getSupabaseBrowserClient();
      await supabase?.auth.signOut();
    }
    setUser(null);
    writeLS("user", null);
    pushToast({ title: "Tizimdan chiqdingiz", variant: "info" });
  }, [isLiveSupabase, pushToast]);

  const updateProfile = useCallback(
    async (patch: Partial<Profile>) => {
      if (!user) return;
      const updated = { ...user, ...patch };
      setUser(updated);
      if (isLiveSupabase) {
        const supabase = getSupabaseBrowserClient();
        await supabase
          ?.from("profiles")
          .update({ full_name: updated.full_name, phone: updated.phone })
          .eq("id", user.id);
      } else {
        writeLS("user", updated);
      }
      pushToast({ title: "Profil ma'lumotlari saqlandi", variant: "success" });
    },
    [isLiveSupabase, pushToast, user]
  );

  const addAddress = useCallback(
    async (address: Omit<Address, "id">) => {
      const created: Address = { ...address, id: `addr-${Date.now()}` };
      if (isLiveSupabase && user) {
        const supabase = getSupabaseBrowserClient();
        const { data } = await supabase!
          .from("addresses")
          .insert({ ...address, profile_id: user.id })
          .select()
          .single();
        if (data) created.id = data.id;
      }
      setAddresses((prev) => {
        const next = [created, ...prev];
        writeLS("addresses", next);
        return next;
      });
      pushToast({ title: "Yangi manzil qo'shildi", variant: "success" });
    },
    [isLiveSupabase, pushToast, user]
  );

  const deleteAddress = useCallback(
    async (id: string) => {
      if (isLiveSupabase) {
        const supabase = getSupabaseBrowserClient();
        await supabase?.from("addresses").delete().eq("id", id);
      }
      setAddresses((prev) => {
        const next = prev.filter((a) => a.id !== id);
        writeLS("addresses", next);
        return next;
      });
      pushToast({ title: "Manzil o'chirildi", variant: "info" });
    },
    [isLiveSupabase, pushToast]
  );

  // Coupon & Checkout
  const validateCoupon = useCallback(
    (code: string, subtotal: number) => {
      const normalized = code.trim().toUpperCase();
      if (!normalized) {
        return { valid: false, discount: 0, message: "Promokod kiriting" };
      }
      const c = coupons.find((cp) => cp.code.toUpperCase() === normalized && cp.is_active);
      if (!c) {
        return { valid: false, discount: 0, message: "Bunday promokod topilmadi" };
      }
      if (subtotal < c.min_order_amount) {
        return {
          valid: false,
          discount: 0,
          message: `Minimal buyurtma summasi: ${c.min_order_amount.toLocaleString("ru-RU")} so'm`,
        };
      }
      let discount =
        c.discount_type === "percent"
          ? Math.round((subtotal * c.discount_value) / 100)
          : c.discount_value;
      if (c.max_discount_amount && discount > c.max_discount_amount) {
        discount = c.max_discount_amount;
      }
      return {
        valid: true,
        discount,
        coupon: c,
        message: `"${c.code}" qo'llandi — ${c.title}`,
      };
    },
    [coupons]
  );

  const placeOrder = useCallback(
    async (input: PlaceOrderInput): Promise<Order> => {
      const subtotal = cart.reduce((s, i) => s + i.product.price * i.quantity, 0);
      const couponCheck = input.coupon_code
        ? validateCoupon(input.coupon_code, subtotal)
        : { valid: false, discount: 0, coupon: undefined };
      const discount_amount = couponCheck.valid ? couponCheck.discount : 0;
      const delivery_fee =
        input.delivery_type === "pickup" || subtotal >= 2000000 ? 0 : 45000;
      const total_amount = Math.max(0, subtotal - discount_amount + delivery_fee);
      const orderNumber = `UB-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

      const orderId = `ord-${Date.now()}`;
      const orderItems = cart.map((item, idx) => ({
        id: `oi-${Date.now()}-${idx}`,
        order_id: orderId,
        product_id: item.product.id,
        product_name: item.product.name,
        product_sku: item.product.sku,
        product_image: item.product.image_url,
        unit_price: item.product.price,
        quantity: item.quantity,
        total_price: item.product.price * item.quantity,
      }));

      const newOrder: Order = {
        id: orderId,
        order_number: orderNumber,
        profile_id: user?.id ?? null,
        branch_id: input.branch_id ?? null,
        coupon_id: couponCheck.coupon?.id ?? null,
        status: "pending",
        payment_status:
          input.payment_method === "payme" || input.payment_method === "click"
            ? "paid"
            : "unpaid",
        payment_method: input.payment_method,
        delivery_type: input.delivery_type,
        subtotal,
        discount_amount,
        delivery_fee,
        total_amount,
        customer_name: input.customer_name,
        customer_phone: input.customer_phone,
        customer_email: input.customer_email,
        delivery_address: input.delivery_address,
        notes: input.notes,
        items: orderItems,
        created_at: new Date().toISOString(),
      };

      if (isLiveSupabase) {
        const supabase = getSupabaseBrowserClient();
        if (supabase) {
          const { data: insertedOrder } = await supabase
            .from("orders")
            .insert({
              order_number: orderNumber,
              profile_id: user?.id ?? null,
              branch_id: input.branch_id ?? null,
              coupon_id: couponCheck.coupon?.id ?? null,
              status: newOrder.status,
              payment_status: newOrder.payment_status,
              payment_method: newOrder.payment_method,
              delivery_type: newOrder.delivery_type,
              subtotal,
              discount_amount,
              delivery_fee,
              total_amount,
              customer_name: input.customer_name,
              customer_phone: input.customer_phone,
              customer_email: input.customer_email,
              delivery_address: input.delivery_address,
              notes: input.notes ?? "",
            })
            .select()
            .single();

          if (insertedOrder) {
            newOrder.id = insertedOrder.id;
            await supabase.from("order_items").insert(
              orderItems.map((oi) => ({
                order_id: insertedOrder.id,
                product_id: oi.product_id,
                product_name: oi.product_name,
                product_sku: oi.product_sku,
                product_image: oi.product_image,
                unit_price: oi.unit_price,
                quantity: oi.quantity,
                total_price: oi.total_price,
              }))
            );
            await supabase.from("payments").insert({
              order_id: insertedOrder.id,
              amount: total_amount,
              provider: input.payment_method === "card_on_delivery" ? "terminal" : input.payment_method === "installment" ? "uzum" : input.payment_method,
              status: newOrder.payment_status === "paid" ? "completed" : "pending",
              paid_at: newOrder.payment_status === "paid" ? new Date().toISOString() : null,
            });
          }
        }
      }

      setOrders((prev) => {
        const next = [newOrder, ...prev];
        if (!isLiveSupabase) writeLS("orders", next);
        return next;
      });

      // Deduct stock locally for instant UI feedback
      setProducts((prev) => {
        const next = prev.map((p) => {
          const ordered = cart.find((c) => c.product.id === p.id);
          return ordered ? { ...p, stock: Math.max(0, p.stock - ordered.quantity) } : p;
        });
        if (!isLiveSupabase) writeLS("products", next);
        return next;
      });

      // Upsert customer summary
      setCustomers((prev) => {
        const exists = prev.find((c) => c.phone === input.customer_phone);
        const next = exists
          ? prev.map((c) =>
              c.id === exists.id
                ? {
                    ...c,
                    orders_count: c.orders_count + 1,
                    total_spent: c.total_spent + total_amount,
                    loyalty_points: c.loyalty_points + Math.round(total_amount * 0.01),
                  }
                : c
            )
          : [
              {
                id: `cust-${Date.now()}`,
                profile_id: user?.id ?? null,
                full_name: input.customer_name,
                phone: input.customer_phone,
                email: input.customer_email,
                loyalty_points: Math.round(total_amount * 0.01),
                total_spent: total_amount,
                orders_count: 1,
                segment: "new" as const,
                created_at: new Date().toISOString(),
              },
              ...prev,
            ];
        if (!isLiveSupabase) writeLS("customers", next);
        return next;
      });

      clearCart();
      pushToast({
        title: `Buyurtma #${orderNumber} qabul qilindi!`,
        description: "Operatorimiz tez orada siz bilan bog'lanadi.",
        variant: "success",
      });
      return newOrder;
    },
    [cart, clearCart, isLiveSupabase, pushToast, user, validateCoupon]
  );

  const addReview = useCallback(
    async (review: Omit<Review, "id" | "created_at" | "is_approved">) => {
      const created: Review = {
        ...review,
        id: `rev-${Date.now()}`,
        is_approved: true,
        created_at: new Date().toISOString(),
      };
      if (isLiveSupabase) {
        const supabase = getSupabaseBrowserClient();
        await supabase?.from("reviews").insert({
          product_id: review.product_id,
          profile_id: user?.id ?? null,
          author_name: review.author_name,
          rating: review.rating,
          title: review.title,
          comment: review.comment,
          is_verified_purchase: review.is_verified_purchase,
        });
      }
      setReviews((prev) => {
        const next = [created, ...prev];
        if (!isLiveSupabase) writeLS("reviews", next);
        return next;
      });
      pushToast({ title: "Sharhingiz uchun rahmat!", variant: "success" });
    },
    [isLiveSupabase, pushToast, user]
  );

  // Admin CRUD
  const uploadImage = useCallback(
    async (file: File): Promise<string> => {
      if (isLiveSupabase) {
        const supabase = getSupabaseBrowserClient();
        if (supabase) {
          const ext = file.name.split(".").pop() || "jpg";
          const filePath = `uploads/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
          const { error } = await supabase.storage
            .from("uybozor-media")
            .upload(filePath, file, { upsert: true });
          if (!error) {
            const { data } = supabase.storage
              .from("uybozor-media")
              .getPublicUrl(filePath);
            if (data.publicUrl) return data.publicUrl;
          }
        }
      }
      return await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error("Rasm o'qishda xatolik"));
        reader.readAsDataURL(file);
      });
    },
    [isLiveSupabase]
  );

  const saveProduct = useCallback(
    async (input: Partial<Product> & { id?: string }): Promise<Product> => {
      const cat = categories.find((c) => c.id === input.category_id) ?? categories[0];
      const brand = brands.find((b) => b.id === input.brand_id) ?? brands[0];
      const slug =
        input.slug ||
        (input.name || "mahsulot")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "") +
          "-" +
          Math.floor(100 + Math.random() * 900);

      const existing = input.id ? products.find((p) => p.id === input.id) : undefined;
      const productObj: Product = {
        id: existing?.id ?? `prod-${Date.now()}`,
        name: input.name ?? existing?.name ?? "Yangi mahsulot",
        slug: existing?.slug ?? slug,
        sku: input.sku ?? existing?.sku ?? `UB-${Math.floor(1000 + Math.random() * 9000)}`,
        category_id: cat.id,
        category_slug: cat.slug,
        category_name: cat.name,
        brand_id: brand?.id ?? null,
        brand_name: brand?.name ?? "",
        short_description: input.short_description ?? existing?.short_description ?? "",
        description: input.description ?? existing?.description ?? "",
        price: Number(input.price ?? existing?.price ?? 0),
        compare_at_price:
          input.compare_at_price !== undefined
            ? input.compare_at_price
              ? Number(input.compare_at_price)
              : null
            : existing?.compare_at_price ?? null,
        cost_price: Number(input.cost_price ?? existing?.cost_price ?? 0),
        currency: "UZS",
        warranty_months: Number(input.warranty_months ?? existing?.warranty_months ?? 12),
        specs: input.specs ?? existing?.specs ?? {},
        tags: input.tags ?? existing?.tags ?? [],
        seasonal_tags: input.seasonal_tags ?? existing?.seasonal_tags ?? ["winter", "spring", "summer", "autumn"],
        is_featured: input.is_featured ?? existing?.is_featured ?? false,
        is_seasonal: input.is_seasonal ?? existing?.is_seasonal ?? false,
        is_active: input.is_active ?? existing?.is_active ?? true,
        rating_avg: existing?.rating_avg ?? 5.0,
        review_count: existing?.review_count ?? 0,
        image_url: input.image_url ?? existing?.image_url ?? "/images/products/refrigerator.jpg",
        stock: Number(input.stock ?? existing?.stock ?? 10),
        created_at: existing?.created_at ?? new Date().toISOString(),
      };

      if (isLiveSupabase) {
        const supabase = getSupabaseBrowserClient();
        if (supabase) {
          const payload = {
            name: productObj.name,
            slug: productObj.slug,
            sku: productObj.sku,
            category_id: productObj.category_id,
            brand_id: productObj.brand_id,
            short_description: productObj.short_description,
            description: productObj.description,
            price: productObj.price,
            compare_at_price: productObj.compare_at_price,
            cost_price: productObj.cost_price,
            warranty_months: productObj.warranty_months,
            specs: productObj.specs,
            tags: productObj.tags,
            seasonal_tags: productObj.seasonal_tags,
            is_featured: productObj.is_featured,
            is_seasonal: productObj.is_seasonal,
            is_active: productObj.is_active,
          };
          if (existing) {
            await supabase.from("products").update(payload).eq("id", existing.id);
            await supabase
              .from("product_images")
              .update({ url: productObj.image_url })
              .eq("product_id", existing.id)
              .eq("is_primary", true);
          } else {
            const { data } = await supabase.from("products").insert(payload).select().single();
            if (data) {
              productObj.id = data.id;
              await supabase.from("product_images").insert({
                product_id: data.id,
                url: productObj.image_url,
                alt_text: productObj.name,
                is_primary: true,
                sort_order: 1,
              });
              if (branches[0]) {
                await supabase.from("inventory").upsert({
                  product_id: data.id,
                  branch_id: branches[0].id,
                  quantity: productObj.stock,
                });
              }
            }
          }
        }
      }

      setProducts((prev) => {
        const next = existing
          ? prev.map((p) => (p.id === existing.id ? productObj : p))
          : [productObj, ...prev];
        if (!isLiveSupabase) writeLS("products", next);
        return next;
      });

      pushToast({
        title: existing ? "Mahsulot yangilandi" : "Yangi mahsulot qo'shildi",
        description: productObj.name,
        variant: "success",
      });
      return productObj;
    },
    [branches, brands, categories, isLiveSupabase, products, pushToast]
  );

  const deleteProduct = useCallback(
    async (id: string) => {
      if (isLiveSupabase) {
        const supabase = getSupabaseBrowserClient();
        await supabase?.from("products").delete().eq("id", id);
      }
      setProducts((prev) => {
        const next = prev.filter((p) => p.id !== id);
        if (!isLiveSupabase) writeLS("products", next);
        return next;
      });
      pushToast({ title: "Mahsulot o'chirildi", variant: "info" });
    },
    [isLiveSupabase, pushToast]
  );

  const saveCategory = useCallback(
    async (input: Partial<Category> & { id?: string }) => {
      const existing = input.id ? categories.find((c) => c.id === input.id) : undefined;
      const slug =
        input.slug ||
        (input.name || "kategoriya")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");
      const obj: Category = {
        id: existing?.id ?? `cat-${Date.now()}`,
        name: input.name ?? existing?.name ?? "Yangi kategoriya",
        slug: existing?.slug ?? slug,
        description: input.description ?? existing?.description ?? "",
        icon: input.icon ?? existing?.icon ?? "Package",
        image_url: input.image_url ?? existing?.image_url ?? "/images/products/home-decor.jpg",
        sort_order: input.sort_order ?? existing?.sort_order ?? categories.length + 1,
        is_active: input.is_active ?? true,
      };
      if (isLiveSupabase) {
        const supabase = getSupabaseBrowserClient();
        if (existing) {
          await supabase?.from("categories").update({
            name: obj.name,
            description: obj.description,
            image_url: obj.image_url,
          }).eq("id", existing.id);
        } else {
          const { data } = await supabase!
            .from("categories")
            .insert({
              name: obj.name,
              slug: obj.slug,
              description: obj.description,
              icon: obj.icon,
              image_url: obj.image_url,
              sort_order: obj.sort_order,
            })
            .select()
            .single();
          if (data) obj.id = data.id;
        }
      }
      setCategories((prev) => {
        const next = existing
          ? prev.map((c) => (c.id === existing.id ? obj : c))
          : [...prev, obj];
        if (!isLiveSupabase) writeLS("categories", next);
        return next;
      });
      pushToast({ title: "Kategoriya saqlandi", variant: "success" });
    },
    [categories, isLiveSupabase, pushToast]
  );

  const deleteCategory = useCallback(
    async (id: string) => {
      if (isLiveSupabase) {
        const supabase = getSupabaseBrowserClient();
        await supabase?.from("categories").delete().eq("id", id);
      }
      setCategories((prev) => {
        const next = prev.filter((c) => c.id !== id);
        if (!isLiveSupabase) writeLS("categories", next);
        return next;
      });
      pushToast({ title: "Kategoriya o'chirildi", variant: "info" });
    },
    [isLiveSupabase, pushToast]
  );

  const updateStock = useCallback(
    async (productId: string, newStock: number) => {
      const safeStock = Math.max(0, Math.round(newStock));
      if (isLiveSupabase && branches[0]) {
        const supabase = getSupabaseBrowserClient();
        await supabase?.from("inventory").upsert({
          product_id: productId,
          branch_id: branches[0].id,
          quantity: safeStock,
        });
      }
      setProducts((prev) => {
        const next = prev.map((p) =>
          p.id === productId ? { ...p, stock: safeStock } : p
        );
        if (!isLiveSupabase) writeLS("products", next);
        return next;
      });
      pushToast({ title: "Ombor qoldig'i yangilandi", variant: "success" });
    },
    [branches, isLiveSupabase, pushToast]
  );

  const updateOrderStatus = useCallback(
    async (
      orderId: string,
      status: OrderStatus,
      paymentStatus?: Order["payment_status"]
    ) => {
      if (isLiveSupabase) {
        const supabase = getSupabaseBrowserClient();
        await supabase
          ?.from("orders")
          .update({
            status,
            ...(paymentStatus ? { payment_status: paymentStatus } : {}),
          })
          .eq("id", orderId);
      }
      setOrders((prev) => {
        const next = prev.map((o) =>
          o.id === orderId
            ? { ...o, status, payment_status: paymentStatus ?? o.payment_status }
            : o
        );
        if (!isLiveSupabase) writeLS("orders", next);
        return next;
      });
      pushToast({ title: "Buyurtma holati yangilandi", variant: "success" });
    },
    [isLiveSupabase, pushToast]
  );

  const saveEmployee = useCallback(
    async (input: Partial<Employee> & { id?: string }) => {
      const existing = input.id ? employees.find((e) => e.id === input.id) : undefined;
      const obj: Employee = {
        id: existing?.id ?? `emp-${Date.now()}`,
        branch_id: input.branch_id ?? existing?.branch_id ?? branches[0]?.id ?? null,
        full_name: input.full_name ?? existing?.full_name ?? "",
        phone: input.phone ?? existing?.phone ?? "",
        email: input.email ?? existing?.email ?? "",
        role: input.role ?? existing?.role ?? "manager",
        position: input.position ?? existing?.position ?? "Menejer",
        salary: Number(input.salary ?? existing?.salary ?? 0),
        hired_at: existing?.hired_at ?? new Date().toISOString().slice(0, 10),
        is_active: input.is_active ?? true,
      };
      if (isLiveSupabase) {
        const supabase = getSupabaseBrowserClient();
        if (existing) {
          await supabase?.from("employees").update({
            full_name: obj.full_name,
            phone: obj.phone,
            email: obj.email,
            role: obj.role,
            position: obj.position,
            salary: obj.salary,
            branch_id: obj.branch_id,
          }).eq("id", existing.id);
        } else {
          const { data } = await supabase!
            .from("employees")
            .insert({
              full_name: obj.full_name,
              phone: obj.phone,
              email: obj.email,
              role: obj.role,
              position: obj.position,
              salary: obj.salary,
              branch_id: obj.branch_id,
            })
            .select()
            .single();
          if (data) obj.id = data.id;
        }
      }
      setEmployees((prev) => {
        const next = existing
          ? prev.map((e) => (e.id === existing.id ? obj : e))
          : [obj, ...prev];
        if (!isLiveSupabase) writeLS("employees", next);
        return next;
      });
      pushToast({ title: "Xodim ma'lumoti saqlandi", variant: "success" });
    },
    [branches, employees, isLiveSupabase, pushToast]
  );

  const deleteEmployee = useCallback(
    async (id: string) => {
      if (isLiveSupabase) {
        const supabase = getSupabaseBrowserClient();
        await supabase?.from("employees").delete().eq("id", id);
      }
      setEmployees((prev) => {
        const next = prev.filter((e) => e.id !== id);
        if (!isLiveSupabase) writeLS("employees", next);
        return next;
      });
      pushToast({ title: "Xodim o'chirildi", variant: "info" });
    },
    [isLiveSupabase, pushToast]
  );

  const saveBranch = useCallback(
    async (input: Partial<Branch> & { id?: string }) => {
      const existing = input.id ? branches.find((b) => b.id === input.id) : undefined;
      const obj: Branch = {
        id: existing?.id ?? `branch-${Date.now()}`,
        name: input.name ?? existing?.name ?? "Yangi filial",
        code: input.code ?? existing?.code ?? `UZ-${Math.floor(10 + Math.random() * 90)}`,
        city: input.city ?? existing?.city ?? "Toshkent",
        region: input.region ?? existing?.region ?? "Toshkent shahri",
        address: input.address ?? existing?.address ?? "",
        phone: input.phone ?? existing?.phone ?? "+998 71 200 70 00",
        working_hours: input.working_hours ?? existing?.working_hours ?? "09:00 - 21:00",
        lat: Number(input.lat ?? existing?.lat ?? 41.3111),
        lng: Number(input.lng ?? existing?.lng ?? 69.2797),
        is_pickup_point: input.is_pickup_point ?? true,
        is_active: input.is_active ?? true,
      };
      if (isLiveSupabase) {
        const supabase = getSupabaseBrowserClient();
        if (existing) {
          await supabase?.from("branches").update({
            name: obj.name,
            city: obj.city,
            address: obj.address,
            phone: obj.phone,
            working_hours: obj.working_hours,
          }).eq("id", existing.id);
        } else {
          const { data } = await supabase!.from("branches").insert({
            name: obj.name,
            code: obj.code,
            city: obj.city,
            region: obj.region,
            address: obj.address,
            phone: obj.phone,
            working_hours: obj.working_hours,
            lat: obj.lat,
            lng: obj.lng,
          }).select().single();
          if (data) obj.id = data.id;
        }
      }
      setBranches((prev) => {
        const next = existing
          ? prev.map((b) => (b.id === existing.id ? obj : b))
          : [...prev, obj];
        if (!isLiveSupabase) writeLS("branches", next);
        return next;
      });
      pushToast({ title: "Filial saqlandi", variant: "success" });
    },
    [branches, isLiveSupabase, pushToast]
  );

  const deleteBranch = useCallback(
    async (id: string) => {
      if (isLiveSupabase) {
        const supabase = getSupabaseBrowserClient();
        await supabase?.from("branches").delete().eq("id", id);
      }
      setBranches((prev) => {
        const next = prev.filter((b) => b.id !== id);
        if (!isLiveSupabase) writeLS("branches", next);
        return next;
      });
      pushToast({ title: "Filial o'chirildi", variant: "info" });
    },
    [isLiveSupabase, pushToast]
  );

  const saveBanner = useCallback(
    async (input: Partial<Banner> & { id?: string }) => {
      const existing = input.id ? banners.find((b) => b.id === input.id) : undefined;
      const obj: Banner = {
        id: existing?.id ?? `ban-${Date.now()}`,
        title: input.title ?? existing?.title ?? "Yangi aksiya",
        subtitle: input.subtitle ?? existing?.subtitle ?? "",
        badge_text: input.badge_text ?? existing?.badge_text ?? "AKSIYA",
        image_url: input.image_url ?? existing?.image_url ?? "/images/hero/hero-spring-summer.jpg",
        link_url: input.link_url ?? existing?.link_url ?? "/catalog",
        cta_text: input.cta_text ?? existing?.cta_text ?? "Ko'rish",
        season: input.season ?? existing?.season ?? "all",
        placement: input.placement ?? existing?.placement ?? "promo_grid",
        sort_order: input.sort_order ?? existing?.sort_order ?? banners.length + 1,
        is_active: input.is_active ?? true,
      };
      if (isLiveSupabase) {
        const supabase = getSupabaseBrowserClient();
        if (existing) {
          await supabase?.from("banners").update({
            title: obj.title,
            subtitle: obj.subtitle,
            badge_text: obj.badge_text,
            image_url: obj.image_url,
            link_url: obj.link_url,
            season: obj.season,
            is_active: obj.is_active,
          }).eq("id", existing.id);
        } else {
          const { data } = await supabase!.from("banners").insert({
            title: obj.title,
            subtitle: obj.subtitle,
            badge_text: obj.badge_text,
            image_url: obj.image_url,
            link_url: obj.link_url,
            cta_text: obj.cta_text,
            season: obj.season,
            placement: obj.placement,
            sort_order: obj.sort_order,
          }).select().single();
          if (data) obj.id = data.id;
        }
      }
      setBanners((prev) => {
        const next = existing
          ? prev.map((b) => (b.id === existing.id ? obj : b))
          : [obj, ...prev];
        if (!isLiveSupabase) writeLS("banners", next);
        return next;
      });
      pushToast({ title: "Banner saqlandi", variant: "success" });
    },
    [banners, isLiveSupabase, pushToast]
  );

  const deleteBanner = useCallback(
    async (id: string) => {
      if (isLiveSupabase) {
        const supabase = getSupabaseBrowserClient();
        await supabase?.from("banners").delete().eq("id", id);
      }
      setBanners((prev) => {
        const next = prev.filter((b) => b.id !== id);
        if (!isLiveSupabase) writeLS("banners", next);
        return next;
      });
      pushToast({ title: "Banner o'chirildi", variant: "info" });
    },
    [isLiveSupabase, pushToast]
  );

  const updateSeasonalSetting = useCallback(
    async (setting: SeasonalSetting) => {
      if (!isAdmin) return;
      if (isLiveSupabase) {
        const supabase = getSupabaseBrowserClient();
        await supabase
          ?.from("seasonal_settings")
          .update({
            title: setting.title,
            subtitle: setting.subtitle,
            promo_badge: setting.promo_badge,
            primary_color: setting.primary_color,
            accent_color: setting.accent_color,
            surface_tint: setting.surface_tint,
            hero_image_url: setting.hero_image_url,
            promo_code: setting.promo_code,
          })
          .eq("season", setting.season);
      }
      setSeasonalSettings((prev) => {
        const next = prev.map((s) => (s.season === setting.season ? setting : s));
        if (!isLiveSupabase) writeLS("seasonalSettings", next);
        return next;
      });
      pushToast({ title: "Mavsumiy dizayn yangilandi", variant: "success" });
    },
    [isAdmin, isLiveSupabase, pushToast]
  );

  const setSeasonMode = useCallback(
    async (autoMode: boolean, overrideSeason: SeasonKey | null) => {
      if (!isAdmin) return;
      if (isLiveSupabase) {
        const supabase = getSupabaseBrowserClient();
        await supabase
          ?.from("seasonal_settings")
          .update({
            is_auto_mode: autoMode,
            active_override_season: autoMode ? null : overrideSeason,
          })
          .in("season", ["winter", "spring", "summer", "autumn"]);
      }
      setSeasonalSettings((prev) => {
        const next = prev.map((s) => ({
          ...s,
          is_auto_mode: autoMode,
          active_override_season: autoMode ? null : overrideSeason,
        }));
        if (!isLiveSupabase) writeLS("seasonalSettings", next);
        return next;
      });
      pushToast({
        title: autoMode
          ? "Avtomatik fasl rejimi yoqildi (Toshkent vaqti)"
          : `Fasl dizayni almashtirildi`,
        variant: "success",
      });
    },
    [isAdmin, isLiveSupabase, pushToast]
  );

  const addExpense = useCallback(
    async (expense: Omit<Expense, "id">) => {
      const created: Expense = { ...expense, id: `exp-${Date.now()}` };
      if (isLiveSupabase) {
        const supabase = getSupabaseBrowserClient();
        const { data } = await supabase!.from("expenses").insert(expense).select().single();
        if (data) created.id = data.id;
      }
      setExpenses((prev) => {
        const next = [created, ...prev];
        if (!isLiveSupabase) writeLS("expenses", next);
        return next;
      });
      pushToast({ title: "Xarajat qayd etildi", variant: "success" });
    },
    [isLiveSupabase, pushToast]
  );

  const deleteExpense = useCallback(
    async (id: string) => {
      if (isLiveSupabase) {
        const supabase = getSupabaseBrowserClient();
        await supabase?.from("expenses").delete().eq("id", id);
      }
      setExpenses((prev) => {
        const next = prev.filter((e) => e.id !== id);
        if (!isLiveSupabase) writeLS("expenses", next);
        return next;
      });
      pushToast({ title: "Xarajat o'chirildi", variant: "info" });
    },
    [isLiveSupabase, pushToast]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );

  const value: StoreContextValue = {
    isHydrated,
    isLiveSupabase,
    user,
    isAdmin,
    products,
    categories,
    brands,
    branches,
    banners,
    seasonalSettings,
    activeSeason,
    activeSeasonalSetting,
    isAutoSeason,
    coupons,
    orders,
    customers,
    employees,
    expenses,
    reviews,
    addresses,
    cart,
    cartCount,
    cartSubtotal,
    favorites,
    toasts,
    dismissToast,
    pushToast,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    toggleFavorite,
    signIn,
    signUp,
    signOut,
    updateProfile,
    addAddress,
    deleteAddress,
    validateCoupon,
    placeOrder,
    addReview,
    saveProduct,
    deleteProduct,
    uploadImage,
    saveCategory,
    deleteCategory,
    updateStock,
    updateOrderStatus,
    saveEmployee,
    deleteEmployee,
    saveBranch,
    deleteBranch,
    saveBanner,
    deleteBanner,
    updateSeasonalSetting,
    setSeasonMode,
    addExpense,
    deleteExpense,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
