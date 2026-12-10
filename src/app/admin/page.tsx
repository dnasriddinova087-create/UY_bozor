"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Package,
  FolderTree,
  Warehouse,
  ShoppingCart,
  Users,
  UserCog,
  Image as ImageIcon,
  SunSnow,
  Store,
  BarChart3,
  ArrowLeft,
  LogOut,
  ShieldCheck,
  Database,
  Menu,
  X,
  TrendingUp,
  AlertTriangle,
  FileSpreadsheet,
  FileText,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { UybozorLogo } from "@/components/Logo";
import { ORDER_STATUS_META, formatUZS } from "@/lib/format";
import { exportFinanceToExcel, exportFinanceToPDF } from "@/lib/exports";
import { AdminProductsTab } from "@/components/admin/AdminProductsTab";
import {
  AdminCategoriesTab,
  AdminCustomersTab,
  AdminEmployeesTab,
  AdminInventoryTab,
  AdminOrdersTab,
} from "@/components/admin/AdminOperationsTabs";
import {
  AdminBannersTab,
  AdminBranchesTab,
  AdminFinanceTab,
  AdminSeasonsTab,
} from "@/components/admin/AdminMarketingFinanceTabs";

type AdminTab =
  | "overview"
  | "products"
  | "categories"
  | "inventory"
  | "orders"
  | "customers"
  | "employees"
  | "banners"
  | "seasons"
  | "branches"
  | "finance";

const NAV_ITEMS: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "overview", label: "Umumiy ko'rinish", icon: LayoutDashboard },
  { id: "products", label: "Mahsulotlar", icon: Package },
  { id: "categories", label: "Kategoriyalar", icon: FolderTree },
  { id: "inventory", label: "Ombor qoldiqlari", icon: Warehouse },
  { id: "orders", label: "Buyurtmalar", icon: ShoppingCart },
  { id: "customers", label: "Mijozlar", icon: Users },
  { id: "employees", label: "Xodimlar va rollar", icon: UserCog },
  { id: "banners", label: "Banner va reklama", icon: ImageIcon },
  { id: "seasons", label: "Fasllar dizayni", icon: SunSnow },
  { id: "branches", label: "Filiallar", icon: Store },
  { id: "finance", label: "Moliya va eksport", icon: BarChart3 },
];

export default function AdminPage() {
  const {
    user,
    isAdmin,
    isLiveSupabase,
    products,
    orders,
    customers,
    expenses,
    signIn,
    signOut,
  } = useStore();

  const [tab, setTab] = useState<AdminTab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Admin gate login state
  const [email, setEmail] = useState("admin@uybozor.uz");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#FAF9F7] flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between">
            <UybozorLogo />
            <span className="inline-flex items-center gap-1 rounded-full bg-zinc-950 px-3 py-1 text-[11px] font-bold text-white">
              <ShieldCheck className="h-3.5 w-3.5" /> Admin
            </span>
          </div>

          <div>
            <h1 className="font-display text-2xl font-extrabold text-zinc-950">
              Administrator kirishi
            </h1>
            <p className="text-xs sm:text-sm text-zinc-500 mt-1">
              UYBOZOR boshqaruv tizimiga faqat ruxsat etilgan xodimlar kira
              oladi.
            </p>
          </div>

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setAuthError("");
              const res = await signIn(email, password);
              if (!res.ok) setAuthError(res.error || "Kirish rad etildi");
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold text-zinc-600 mb-1">
                Admin email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 rounded-xl border border-stone-200 px-3.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-600 mb-1">
                Parol
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-11 rounded-xl border border-stone-200 px-3.5 text-sm"
              />
            </div>
            {authError && (
              <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                {authError}
              </p>
            )}
            <button
              type="submit"
              className="w-full h-11 rounded-xl bg-zinc-950 text-sm font-bold text-white hover:bg-zinc-800 cursor-pointer"
            >
              Panelga kirish
            </button>
          </form>

          {!isLiveSupabase && (
            <div className="rounded-2xl bg-stone-50 border border-stone-200 p-3.5 space-y-2 text-xs text-zinc-600">
              <p className="font-bold text-zinc-900">
                Mahalliy sinov rejimi (Supabase ulanmagan):
              </p>
              <p>Email: admin@uybozor.uz | Parol: admin123</p>
              <button
                type="button"
                onClick={() => signIn("admin@uybozor.uz", "admin123")}
                className="w-full rounded-xl bg-amber-500 py-2 font-bold text-zinc-950 hover:bg-amber-400 cursor-pointer"
              >
                Bir tugma bilan Admin kirish
              </button>
            </div>
          )}

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 hover:text-zinc-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Do&apos;konga qaytish
          </Link>
        </div>
      </div>
    );
  }

  const totalRevenue = orders
    .filter((o) => o.status !== "cancelled" && o.status !== "refunded")
    .reduce((s, o) => s + o.total_amount, 0);
  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
  const lowStockProducts = products.filter((p) => p.stock <= 8);

  const SidebarContent = (
    <div className="flex h-full flex-col bg-zinc-950 text-zinc-300">
      <div className="p-5 border-b border-zinc-800 flex items-center justify-between">
        <Link href="/">
          <UybozorLogo dark />
        </Link>
        <button
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setTab(item.id);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition cursor-pointer ${
                active
                  ? "bg-white text-zinc-950 shadow-sm"
                  : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="p-4 border-t border-zinc-800 space-y-2.5">
        <div className="flex items-center gap-2 rounded-xl bg-zinc-900 px-3 py-2 text-[11px]">
          <Database
            className={`h-4 w-4 shrink-0 ${
              isLiveSupabase ? "text-emerald-400" : "text-amber-400"
            }`}
          />
          <span className="truncate">
            {isLiveSupabase ? "Supabase Live Ulangan" : "Mahalliy baza rejimi"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-800 py-2 text-xs font-semibold text-zinc-300 hover:bg-zinc-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Do&apos;kon
          </Link>
          <button
            onClick={() => signOut()}
            className="inline-flex items-center justify-center rounded-xl border border-zinc-800 p-2 text-zinc-400 hover:text-white hover:bg-zinc-900 cursor-pointer"
            title="Chiqish"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5F4F1] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {SidebarContent}
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="relative w-64 h-full z-10">{SidebarContent}</div>
        </div>
      )}

      {/* Main Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-stone-200 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden rounded-xl border border-stone-200 p-2 text-zinc-700"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="font-display text-lg font-extrabold text-zinc-950">
              {NAV_ITEMS.find((n) => n.id === tab)?.label}
            </h1>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="hidden sm:inline text-zinc-500">
              {user?.full_name}
            </span>
            <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 font-bold text-emerald-700">
              Admin Faol
            </span>
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {tab === "overview" && (
            <div className="space-y-6">
              {/* KPI Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {[
                  {
                    label: "Jami tushum",
                    value: formatUZS(totalRevenue),
                    sub: `${orders.length} ta buyurtma`,
                    icon: TrendingUp,
                    accent: "text-emerald-600 bg-emerald-50",
                  },
                  {
                    label: "Sof foyda",
                    value: formatUZS(totalRevenue - totalExpenses),
                    sub: `Xarajatlar: ${formatUZS(totalExpenses)}`,
                    icon: BarChart3,
                    accent: "text-sky-600 bg-sky-50",
                  },
                  {
                    label: "Faol mahsulotlar",
                    value: `${products.length} ta`,
                    sub: `${lowStockProducts.length} ta kam qoldiq`,
                    icon: Package,
                    accent: "text-amber-600 bg-amber-50",
                  },
                  {
                    label: "Mijozlar bazasi",
                    value: `${customers.length} nafar`,
                    sub: "CRM faol sinxronizatsiya",
                    icon: Users,
                    accent: "text-violet-600 bg-violet-50",
                  },
                ].map((k) => {
                  const Icon = k.icon;
                  return (
                    <div
                      key={k.label}
                      className="rounded-2xl border border-stone-200 bg-white p-5 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-zinc-500">
                          {k.label}
                        </span>
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-xl ${k.accent}`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                      </div>
                      <p className="font-display text-2xl font-extrabold text-zinc-950">
                        {k.value}
                      </p>
                      <p className="text-xs text-zinc-500">{k.sub}</p>
                    </div>
                  );
                })}
              </div>

              {/* Quick Export & Recent Orders */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8 rounded-2xl border border-stone-200 bg-white p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-base font-extrabold text-zinc-950">
                      So&apos;nggi buyurtmalar
                    </h2>
                    <button
                      onClick={() => setTab("orders")}
                      className="text-xs font-bold text-sky-700 hover:underline cursor-pointer"
                    >
                      Barchasini ko&apos;rish
                    </button>
                  </div>
                  <div className="space-y-2.5">
                    {orders.slice(0, 5).map((o) => {
                      const st = ORDER_STATUS_META[o.status];
                      return (
                        <div
                          key={o.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-stone-100 bg-stone-50/70 p-3 text-sm"
                        >
                          <div>
                            <span className="font-mono font-bold text-zinc-900">
                              {o.order_number}
                            </span>{" "}
                            <span className="text-zinc-600">
                              — {o.customer_name}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span
                              className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                              style={{ backgroundColor: st.bg, color: st.color }}
                            >
                              {st.label}
                            </span>
                            <span className="font-bold text-zinc-950">
                              {formatUZS(o.total_amount)}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-4 space-y-4">
                  <div className="rounded-2xl border border-stone-200 bg-white p-5 space-y-3">
                    <h2 className="font-display text-base font-extrabold text-zinc-950">
                      Tezkor eksport
                    </h2>
                    <button
                      onClick={() => exportFinanceToExcel(orders, expenses)}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                    >
                      <FileSpreadsheet className="h-4 w-4" /> Excel hisobot (.xlsx)
                    </button>
                    <button
                      onClick={() => exportFinanceToPDF(orders, expenses)}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 py-2.5 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
                    >
                      <FileText className="h-4 w-4" /> PDF hisobot (.pdf)
                    </button>
                  </div>

                  <div className="rounded-2xl border border-stone-200 bg-white p-5 space-y-2.5">
                    <h2 className="font-display text-sm font-extrabold text-zinc-950 flex items-center gap-1.5">
                      <AlertTriangle className="h-4 w-4 text-amber-500" /> Kam
                      qoldiqli mahsulotlar
                    </h2>
                    {lowStockProducts.length === 0 ? (
                      <p className="text-xs text-zinc-500">
                        Barcha mahsulotlar yetarli miqdorda.
                      </p>
                    ) : (
                      lowStockProducts.slice(0, 4).map((p) => (
                        <div
                          key={p.id}
                          className="flex items-center justify-between text-xs py-1 border-b border-stone-100 last:border-0"
                        >
                          <span className="truncate pr-2 text-zinc-700">
                            {p.name}
                          </span>
                          <span className="font-bold text-amber-700 shrink-0">
                            {p.stock} dona
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === "products" && <AdminProductsTab />}
          {tab === "categories" && <AdminCategoriesTab />}
          {tab === "inventory" && <AdminInventoryTab />}
          {tab === "orders" && <AdminOrdersTab />}
          {tab === "customers" && <AdminCustomersTab />}
          {tab === "employees" && <AdminEmployeesTab />}
          {tab === "banners" && <AdminBannersTab />}
          {tab === "seasons" && <AdminSeasonsTab />}
          {tab === "branches" && <AdminBranchesTab />}
          {tab === "finance" && <AdminFinanceTab />}
        </main>
      </div>
    </div>
  );
}
