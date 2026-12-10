export type SeasonKey = "winter" | "spring" | "summer" | "autumn";

export type UserRole =
  | "customer"
  | "manager"
  | "warehouse"
  | "courier"
  | "admin"
  | "super_admin";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "preparing"
  | "delivering"
  | "delivered"
  | "cancelled"
  | "refunded";

export type PaymentStatus = "unpaid" | "partial" | "paid" | "refunded";

export type PaymentMethod =
  | "cash"
  | "card_on_delivery"
  | "payme"
  | "click"
  | "uzum"
  | "installment";

export interface Profile {
  id: string;
  full_name: string;
  phone: string;
  email: string;
  avatar_url?: string | null;
  role: UserRole;
  preferred_language: string;
  is_active: boolean;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  image_url: string;
  parent_id?: string | null;
  sort_order: number;
  is_active: boolean;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo_url?: string | null;
  country: string;
  description: string;
  is_active: boolean;
}

export interface ProductImage {
  id: string;
  product_id: string;
  url: string;
  alt_text: string;
  is_primary: boolean;
  sort_order: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  category_id: string;
  category_slug?: string;
  category_name?: string;
  brand_id?: string | null;
  brand_name?: string;
  short_description: string;
  description: string;
  price: number;
  compare_at_price?: number | null;
  cost_price: number;
  currency: string;
  warranty_months: number;
  specs: Record<string, string>;
  tags: string[];
  seasonal_tags: string[];
  is_featured: boolean;
  is_seasonal: boolean;
  is_active: boolean;
  rating_avg: number;
  review_count: number;
  image_url: string;
  images?: ProductImage[];
  stock: number;
  created_at: string;
}

export interface Branch {
  id: string;
  name: string;
  code: string;
  city: string;
  region: string;
  address: string;
  phone: string;
  working_hours: string;
  lat: number;
  lng: number;
  is_pickup_point: boolean;
  is_active: boolean;
}

export interface InventoryRecord {
  id: string;
  product_id: string;
  branch_id: string;
  quantity: number;
  reserved_quantity: number;
  min_stock_level: number;
  updated_at: string;
}

export interface InventoryMovement {
  id: string;
  product_id: string;
  branch_id: string;
  movement_type: "in" | "out" | "transfer" | "adjustment" | "return";
  quantity: number;
  reference_id?: string;
  notes: string;
  created_at: string;
}

export interface Customer {
  id: string;
  profile_id?: string | null;
  full_name: string;
  phone: string;
  email?: string;
  loyalty_points: number;
  total_spent: number;
  orders_count: number;
  segment: "new" | "standard" | "vip" | "corporate";
  notes?: string;
  created_at: string;
}

export interface Address {
  id: string;
  customer_id?: string | null;
  profile_id?: string | null;
  label: string;
  region: string;
  city: string;
  district: string;
  street: string;
  apartment?: string;
  landmark?: string;
  is_default: boolean;
}

export interface Coupon {
  id: string;
  code: string;
  title: string;
  discount_type: "percent" | "fixed";
  discount_value: number;
  min_order_amount: number;
  max_discount_amount?: number | null;
  usage_limit?: number | null;
  used_count: number;
  is_active: boolean;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  product_name: string;
  product_sku: string;
  product_image: string;
  unit_price: number;
  quantity: number;
  total_price: number;
}

export interface Order {
  id: string;
  order_number: string;
  customer_id?: string | null;
  profile_id?: string | null;
  branch_id?: string | null;
  coupon_id?: string | null;
  status: OrderStatus;
  payment_status: PaymentStatus;
  payment_method: PaymentMethod;
  delivery_type: "courier" | "pickup";
  subtotal: number;
  discount_amount: number;
  delivery_fee: number;
  total_amount: number;
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  delivery_address: {
    region?: string;
    city?: string;
    district?: string;
    street?: string;
    apartment?: string;
    landmark?: string;
    branch_name?: string;
  };
  notes?: string;
  items: OrderItem[];
  created_at: string;
}

export interface PaymentRecord {
  id: string;
  order_id: string;
  amount: number;
  currency: string;
  provider: string;
  status: "pending" | "completed" | "failed" | "refunded";
  transaction_id?: string;
  paid_at?: string;
  created_at: string;
}

export interface Review {
  id: string;
  product_id: string;
  profile_id?: string | null;
  author_name: string;
  rating: number;
  title: string;
  comment: string;
  is_verified_purchase: boolean;
  is_approved: boolean;
  created_at: string;
}

export interface Employee {
  id: string;
  profile_id?: string | null;
  branch_id?: string | null;
  full_name: string;
  phone: string;
  email: string;
  role: "super_admin" | "admin" | "manager" | "warehouse" | "courier" | "support";
  position: string;
  salary: number;
  hired_at: string;
  is_active: boolean;
}

export interface NotificationItem {
  id: string;
  profile_id?: string | null;
  title: string;
  message: string;
  type: "info" | "order" | "promo" | "system" | "stock";
  link?: string;
  is_read: boolean;
  created_at: string;
}

export interface SeasonalSetting {
  id: string;
  season: SeasonKey;
  is_auto_mode: boolean;
  active_override_season: SeasonKey | null;
  title: string;
  subtitle: string;
  promo_badge: string;
  primary_color: string;
  accent_color: string;
  surface_tint: string;
  hero_image_url: string;
  banner_cta_text: string;
  banner_cta_link: string;
  promo_code: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  badge_text: string;
  image_url: string;
  mobile_image_url?: string;
  link_url: string;
  cta_text: string;
  season: "all" | SeasonKey;
  placement: "hero" | "promo_grid" | "strip" | "category";
  sort_order: number;
  is_active: boolean;
}

export interface Expense {
  id: string;
  branch_id?: string | null;
  category: "rent" | "salary" | "logistics" | "marketing" | "utilities" | "procurement" | "other";
  title: string;
  amount: number;
  expense_date: string;
  payment_method: string;
  notes?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
