"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  LayoutGrid,
  MapPin,
  Phone,
  Menu,
  X,
  ShieldCheck,
  Sparkles,
  Copy,
  Check,
} from "lucide-react";
import { UybozorLogo } from "./Logo";
import { useStore } from "@/context/StoreContext";
import { SEASON_VISUALS } from "@/lib/seasons";
import { formatUZS } from "@/lib/format";

export function Header() {
  const router = useRouter();
  const {
    products,
    categories,
    cartCount,
    favorites,
    user,
    isAdmin,
    activeSeason,
    activeSeasonalSetting,
    pushToast,
  } = useStore();

  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedPromo, setCopiedPromo] = useState(false);

  const seasonMeta = SEASON_VISUALS[activeSeason];

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return products
      .filter(
        (p) =>
          p.is_active &&
          (p.name.toLowerCase().includes(q) ||
            (p.brand_name ?? "").toLowerCase().includes(q) ||
            (p.category_name ?? "").toLowerCase().includes(q) ||
            p.sku.toLowerCase().includes(q))
      )
      .slice(0, 5);
  }, [products, query]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    router.push(query.trim() ? `/catalog?q=${encodeURIComponent(query.trim())}` : "/catalog");
  };

  const copyPromo = () => {
    if (!activeSeasonalSetting?.promo_code) return;
    navigator.clipboard?.writeText(activeSeasonalSetting.promo_code).catch(() => undefined);
    setCopiedPromo(true);
    pushToast({
      title: `Promokod nusxalandi: ${activeSeasonalSetting.promo_code}`,
      description: "Buyurtma rasmiylashtirishda kiriting",
      variant: "success",
    });
    setTimeout(() => setCopiedPromo(false), 2000);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-stone-200/90">
      {/* Top Seasonal & Utility Strip */}
      <div
        className="text-white text-xs transition-colors duration-500"
        style={{ backgroundColor: "var(--season-primary)" }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 font-medium shrink-0">
              <Sparkles className="h-3 w-3" />
              {seasonMeta.labelUz}
            </span>
            <span className="truncate hidden sm:inline text-white/90">
              {activeSeasonalSetting?.promo_badge}
            </span>
            {activeSeasonalSetting?.promo_code && (
              <button
                onClick={copyPromo}
                className="inline-flex items-center gap-1 rounded-md bg-white/15 hover:bg-white/25 px-2 py-0.5 font-mono text-[11px] font-semibold transition cursor-pointer shrink-0"
                title="Promokodni nusxalash"
              >
                {activeSeasonalSetting.promo_code}
                {copiedPromo ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              </button>
            )}
          </div>

          <div className="hidden md:flex items-center gap-5 text-white/90 shrink-0">
            <Link href="/stores" className="inline-flex items-center gap-1 hover:text-white transition">
              <MapPin className="h-3.5 w-3.5" /> Do&apos;konlar
            </Link>
            <Link href="/delivery" className="hover:text-white transition">
              Yetkazib berish
            </Link>
            <Link href="/warranty" className="hover:text-white transition">
              Kafolat
            </Link>
            <a
              href="tel:+998712007001"
              className="inline-flex items-center gap-1 font-semibold text-white"
            >
              <Phone className="h-3.5 w-3.5" /> +998 71 200 70 01
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="flex h-16 md:h-[72px] items-center justify-between gap-2 md:gap-5">
          {/* Mobile menu toggle + Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200 text-zinc-700 hover:bg-stone-100"
              aria-label="Menyuni ochish"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <Link href="/" aria-label="UYBOZOR bosh sahifa">
              <UybozorLogo />
            </Link>
          </div>

          {/* Catalog Pill Button */}
          <Link
            href="/categories"
            className="hidden lg:inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-95 transition shrink-0"
            style={{ backgroundColor: "var(--season-primary)" }}
          >
            <LayoutGrid className="h-4 w-4" />
            Katalog
          </Link>

          {/* Search Bar with Live Suggestions */}
          <div className="relative flex-1 max-w-xl hidden sm:block">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                placeholder="Mahsulot, brend yoki artikul qidiring..."
                className="w-full h-11 rounded-xl border border-stone-200 bg-stone-50/80 pl-10 pr-24 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none transition"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-zinc-800 transition cursor-pointer"
              >
                Qidirish
              </button>
            </form>

            {searchFocused && suggestions.length > 0 && (
              <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 rounded-2xl border border-stone-200 bg-white p-2 shadow-2xl">
                {suggestions.map((item) => (
                  <Link
                    key={item.id}
                    href={`/products/${item.slug}`}
                    className="flex items-center gap-3 rounded-xl p-2 hover:bg-stone-50 transition"
                  >
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="h-11 w-11 rounded-lg object-cover bg-stone-100 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-zinc-900 truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-zinc-500">
                        {item.brand_name} • {item.category_name}
                      </p>
                    </div>
                    <span className="text-sm font-bold text-zinc-900 shrink-0">
                      {formatUZS(item.price)}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <Link
              href="/favorites"
              className="relative inline-flex h-9 w-9 sm:h-10 sm:w-10 md:w-auto md:px-3 items-center justify-center gap-1.5 rounded-xl border border-transparent hover:border-stone-200 hover:bg-stone-50 text-zinc-700 transition"
              title="Sevimlilar"
            >
              <Heart className="h-5 w-5" />
              <span className="hidden xl:inline text-sm font-medium">Sevimlilar</span>
              {favorites.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 md:static flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[11px] font-bold text-white">
                  {favorites.length}
                </span>
              )}
            </Link>

            <Link
              href="/cart"
              className="relative inline-flex h-9 w-9 sm:h-10 sm:w-10 md:w-auto md:px-3 items-center justify-center gap-1.5 rounded-xl border border-transparent hover:border-stone-200 hover:bg-stone-50 text-zinc-700 transition"
              title="Savatcha"
            >
              <ShoppingBag className="h-5 w-5" />
              <span className="hidden xl:inline text-sm font-medium">Savatcha</span>
              {cartCount > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 md:static flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px] font-bold text-white"
                  style={{ backgroundColor: "var(--season-primary)" }}
                >
                  {cartCount}
                </span>
              )}
            </Link>

            <Link
              href="/account"
              className="inline-flex h-9 w-9 sm:h-10 sm:w-auto sm:px-3 items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-zinc-800 text-sm font-medium transition"
            >
              <User className="h-4 w-4" />
              <span className="hidden md:inline max-w-[96px] truncate">
                {user ? user.full_name.split(" ")[0] : "Kirish"}
              </span>
            </Link>

            <Link
              href="/admin"
              className={`hidden sm:inline-flex h-10 px-3 items-center gap-1.5 rounded-xl text-xs font-semibold transition ${
                isAdmin
                  ? "bg-zinc-900 text-white hover:bg-zinc-800"
                  : "border border-stone-200 text-zinc-600 hover:bg-stone-100"
              }`}
              title="Administrator paneli"
            >
              <ShieldCheck className="h-4 w-4" />
              <span className="hidden lg:inline">Admin</span>
            </Link>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <form onSubmit={handleSearchSubmit} className="sm:hidden pb-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Qidirish: sovutgich, qahva mashinasi..."
              className="w-full h-10 rounded-xl border border-stone-200 bg-stone-50 pl-10 pr-4 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none"
            />
          </div>
        </form>

        {/* Desktop Secondary Category Bar */}
        <nav
          aria-label="Asosiy kategoriyalar"
          className="hidden md:flex items-center gap-1 overflow-x-auto py-2 border-t border-stone-100 text-xs font-medium text-zinc-600"
        >
          <Link
            href="/catalog"
            className="rounded-lg px-3 py-1.5 hover:bg-stone-100 hover:text-zinc-950 whitespace-nowrap transition"
          >
            Barcha mahsulotlar
          </Link>
          {categories.filter((c) => c.is_active).map((cat) => (
            <Link
              key={cat.id}
              href={`/catalog?category=${cat.slug}`}
              className="rounded-lg px-3 py-1.5 hover:bg-stone-100 hover:text-zinc-950 whitespace-nowrap transition"
            >
              {cat.name}
            </Link>
          ))}
          <Link
            href="/about"
            className="ml-auto rounded-lg px-3 py-1.5 hover:bg-stone-100 hover:text-zinc-950 whitespace-nowrap transition"
          >
            Biz haqimizda
          </Link>
          <Link
            href="/contact"
            className="rounded-lg px-3 py-1.5 hover:bg-stone-100 hover:text-zinc-950 whitespace-nowrap transition"
          >
            Aloqa
          </Link>
        </nav>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-stone-200 bg-white px-4 py-4 space-y-4 shadow-xl animate-fade-up">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-2">
              Kategoriyalar
            </p>
            <div className="grid grid-cols-2 gap-2">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/catalog?category=${cat.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl border border-stone-200 bg-stone-50/70 px-3 py-2 text-xs font-medium text-zinc-800 hover:bg-stone-100"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-stone-100 text-sm">
            {[
              { href: "/catalog", label: "Katalog" },
              { href: "/orders", label: "Buyurtmalarim" },
              { href: "/stores", label: "Do'konlar xaritasi" },
              { href: "/delivery", label: "Yetkazib berish" },
              { href: "/warranty", label: "Kafolat va qaytarish" },
              { href: "/about", label: "Biz haqimizda" },
              { href: "/contact", label: "Aloqa" },
              { href: "/admin", label: "Admin panel" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-2 py-1.5 text-zinc-700 hover:bg-stone-100 font-medium"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
