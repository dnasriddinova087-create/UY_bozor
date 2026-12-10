"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  CreditCard,
  MapPin,
  Sparkles,
  CalendarClock,
  CheckCircle2,
  Star,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";
import { CategoryIcon } from "@/components/CategoryIcon";
import { SEASON_VISUALS, getTashkentDateDisplay } from "@/lib/seasons";
import type { SeasonKey } from "@/types/database";

export default function HomePage() {
  const {
    products,
    categories,
    banners,
    branches,
    activeSeason,
    activeSeasonalSetting,
    isAutoSeason,
    setSeasonMode,
  } = useStore();

  const [selectedCategoryTab, setSelectedCategoryTab] = useState<string>("all");

  const seasonVisual = SEASON_VISUALS[activeSeason];
  const tashkentTime = useMemo(() => getTashkentDateDisplay(), []);

  const activeProducts = useMemo(
    () => products.filter((p) => p.is_active),
    [products]
  );

  const filteredShowcase = useMemo(() => {
    const base =
      selectedCategoryTab === "all"
        ? activeProducts
        : activeProducts.filter((p) => p.category_slug === selectedCategoryTab);
    return base.slice(0, 8);
  }, [activeProducts, selectedCategoryTab]);

  const seasonalProducts = useMemo(
    () =>
      activeProducts
        .filter((p) => p.seasonal_tags.includes(activeSeason) || p.is_seasonal)
        .slice(0, 4),
    [activeProducts, activeSeason]
  );

  const promoBanners = useMemo(
    () =>
      banners.filter(
        (b) =>
          b.is_active &&
          b.placement === "promo_grid" &&
          (b.season === "all" || b.season === activeSeason)
      ),
    [banners, activeSeason]
  );

  return (
    <div className="space-y-14 sm:space-y-20">
      {/* ================================================================= */}
      {/* 1. DYNAMIC 4-SEASON HERO SECTION                                  */}
      {/* ================================================================= */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7">
        <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-stone-900/10 min-h-[470px] sm:min-h-[520px] flex items-center">
          {/* Background Photography */}
          <img
            src={
              activeSeasonalSetting?.hero_image_url ||
              "/images/hero/hero-spring-summer.jpg"
            }
            alt={activeSeasonalSetting?.title || "UYBOZOR"}
            className="absolute inset-0 h-full w-full object-cover transition-all duration-700"
          />

          {/* Seasonal Gradient Overlay */}
          <div
            className="absolute inset-0 transition-all duration-700"
            style={{ background: seasonVisual.heroOverlay }}
          />

          {/* Subtle Floating Seasonal Particles */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden select-none">
            {[
              { top: "14%", right: "12%", delay: "0s", size: "text-2xl" },
              { top: "36%", right: "24%", delay: "1.6s", size: "text-lg" },
              { top: "68%", right: "16%", delay: "3.1s", size: "text-xl" },
              { top: "24%", right: "38%", delay: "2.2s", size: "text-sm" },
            ].map((p, i) => (
              <span
                key={i}
                style={{
                  top: p.top,
                  right: p.right,
                  animationDelay: p.delay,
                }}
                className={`absolute text-white/40 animate-float-slow ${p.size}`}
              >
                {seasonVisual.particleSymbol}
              </span>
            ))}
          </div>

          {/* Content */}
          <div className="relative z-10 w-full px-6 py-10 sm:px-12 sm:py-14 lg:px-16">
            <div className="max-w-2xl space-y-5 animate-fade-up">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-3.5 py-1 text-xs font-semibold text-white">
                  <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                  {activeSeasonalSetting?.promo_badge || seasonVisual.labelUz}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black/30 backdrop-blur-md px-3 py-1 text-[11px] font-medium text-white/85">
                  <CalendarClock className="h-3.5 w-3.5" />
                  {isAutoSeason
                    ? `Avtomatik • Toshkent (${seasonVisual.labelUz})`
                    : `Tanlangan • ${seasonVisual.labelUz}`}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white leading-[1.08]">
                {activeSeasonalSetting?.title ||
                  "Uyingiz uchun barcha kerakli narsalar!"}
              </h1>

              <p className="text-sm sm:text-lg text-white/85 max-w-xl leading-relaxed">
                {activeSeasonalSetting?.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href={activeSeasonalSetting?.banner_cta_link || "/catalog"}
                  className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-bold text-zinc-950 shadow-lg hover:bg-stone-100 transition"
                >
                  {activeSeasonalSetting?.banner_cta_text || "Katalogni ko'rish"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/categories"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/10 backdrop-blur-md px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition"
                >
                  Kategoriyalar
                </Link>
              </div>

              {/* Trust Badges inside Hero */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 text-xs text-white/80">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  36 oygacha rasmiy kafolat
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  Toshkent bo&apos;ylab 3 soatda
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  0% muddatli to&apos;lov
                </span>
              </div>
            </div>

            {/* Interactive 4-Season Switcher Pill (bottom-right) */}
            <div className="mt-8 lg:mt-0 lg:absolute lg:bottom-6 lg:right-8 flex flex-wrap items-center gap-1.5 rounded-2xl bg-black/35 backdrop-blur-md border border-white/15 p-1.5">
              {(["winter", "spring", "summer", "autumn"] as SeasonKey[]).map(
                (sk) => {
                  const active = activeSeason === sk && !isAutoSeason;
                  const isCurrentAuto = activeSeason === sk && isAutoSeason;
                  return (
                    <button
                      key={sk}
                      onClick={() => setSeasonMode(false, sk)}
                      className={`rounded-xl px-2.5 py-1.5 text-[11px] font-semibold transition cursor-pointer ${
                        active || isCurrentAuto
                          ? "bg-white text-zinc-950 shadow-sm"
                          : "text-white/80 hover:bg-white/15"
                      }`}
                    >
                      {SEASON_VISUALS[sk].particleSymbol}{" "}
                      {SEASON_VISUALS[sk].labelUz.split(" ")[0]}
                    </button>
                  );
                }
              )}
              {!isAutoSeason && (
                <button
                  onClick={() => setSeasonMode(true, null)}
                  className="rounded-xl px-2.5 py-1.5 text-[11px] font-semibold text-amber-300 hover:bg-white/15 transition cursor-pointer"
                  title={`Toshkent vaqti: ${tashkentTime}`}
                >
                  Avto
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. 6 CORE CATEGORIES GRID                                         */}
      {/* ================================================================= */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-7">
          <div>
            <p
              className="text-xs font-bold uppercase tracking-widest mb-1"
              style={{ color: "var(--season-primary)" }}
            >
              Ommabop bo&apos;limlar
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-zinc-950 tracking-tight">
              Mahsulot kategoriyalari
            </h2>
          </div>
          <Link
            href="/categories"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-700 hover:text-zinc-950 transition"
          >
            Barchasi <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {categories
            .filter((c) => c.is_active)
            .map((cat) => {
              const count = activeProducts.filter(
                (p) => p.category_id === cat.id || p.category_slug === cat.slug
              ).length;
              return (
                <Link
                  key={cat.id}
                  href={`/catalog?category=${cat.slug}`}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white p-3.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-stone-100 mb-3">
                    <img
                      src={cat.image_url}
                      alt={cat.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-2 left-2 flex h-7 w-7 items-center justify-center rounded-lg bg-white/90 text-zinc-800 shadow-sm">
                      <CategoryIcon name={cat.icon} className="h-4 w-4" />
                    </div>
                  </div>
                  <h3 className="font-display text-sm font-bold text-zinc-900 leading-snug line-clamp-2">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-500">
                    {count} ta mahsulot
                  </p>
                </Link>
              );
            })}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. FEATURED & CATEGORY-TABBED PRODUCTS                            */}
      {/* ================================================================= */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
          <div>
            <p
              className="text-xs font-bold uppercase tracking-widest mb-1"
              style={{ color: "var(--season-primary)" }}
            >
              Eng ko&apos;p sotilayotganlar
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-zinc-950 tracking-tight">
              UYBOZOR Tavsiyalari
            </h2>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              onClick={() => setSelectedCategoryTab("all")}
              className={`rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                selectedCategoryTab === "all"
                  ? "text-white shadow-sm"
                  : "bg-white border border-stone-200 text-zinc-700 hover:bg-stone-50"
              }`}
              style={
                selectedCategoryTab === "all"
                  ? { backgroundColor: "var(--season-primary)" }
                  : undefined
              }
            >
              Barchasi
            </button>
            {categories.slice(0, 6).map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategoryTab(cat.slug)}
                className={`rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                  selectedCategoryTab === cat.slug
                    ? "text-white shadow-sm"
                    : "bg-white border border-stone-200 text-zinc-700 hover:bg-stone-50"
                }`}
                style={
                  selectedCategoryTab === cat.slug
                    ? { backgroundColor: "var(--season-primary)" }
                    : undefined
                }
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredShowcase.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 rounded-2xl border border-stone-300 bg-white px-7 py-3.5 text-sm font-bold text-zinc-900 hover:bg-stone-50 transition shadow-sm"
          >
            Barcha mahsulotlarni ko&apos;rish ({activeProducts.length})
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. PROMO BANNERS (DYNAMIC FROM ADMIN)                             */}
      {/* ================================================================= */}
      {promoBanners.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {promoBanners.slice(0, 2).map((ban) => (
              <div
                key={ban.id}
                className="group relative overflow-hidden rounded-3xl border border-stone-200 bg-zinc-950 min-h-[260px] flex items-end p-7 sm:p-9"
              >
                <img
                  src={ban.image_url}
                  alt={ban.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/40 to-transparent" />
                <div className="relative z-10 space-y-2.5 max-w-md">
                  {ban.badge_text && (
                    <span
                      className="inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white"
                      style={{ backgroundColor: "var(--season-accent)" }}
                    >
                      {ban.badge_text}
                    </span>
                  )}
                  <h3 className="font-display text-2xl font-extrabold text-white">
                    {ban.title}
                  </h3>
                  <p className="text-sm text-zinc-200">{ban.subtitle}</p>
                  <Link
                    href={ban.link_url}
                    className="inline-flex items-center gap-1.5 pt-1 text-sm font-bold text-white hover:underline"
                  >
                    {ban.cta_text} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* 5. SEASONAL CURATED COLLECTION                                    */}
      {/* ================================================================= */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="rounded-3xl border border-stone-200/80 p-6 sm:p-10 transition-colors duration-500"
          style={{ backgroundColor: "var(--season-tint)" }}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold text-white mb-2.5"
                style={{ backgroundColor: "var(--season-primary)" }}
              >
                {seasonVisual.particleSymbol} {seasonVisual.labelUz} uchun maxsus
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-zinc-950">
                Mavsumiy saralangan takliflar
              </h2>
            </div>
            <Link
              href={`/catalog?season=${activeSeason}`}
              className="inline-flex items-center gap-1.5 text-sm font-bold hover:underline"
              style={{ color: "var(--season-primary)" }}
            >
              Mavsumiy katalog <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {seasonalProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 6. WHY UYBOZOR — TRUST & SHOWROOMS                                */}
      {/* ================================================================= */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: Truck,
              title: "Tezkor yetkazib berish",
              desc: "Toshkent bo'ylab 3 soat ichida, barcha viloyatlarga 24–48 soatda bepul yetkazish.",
              href: "/delivery",
            },
            {
              icon: ShieldCheck,
              title: "Rasmiy servis kafolati",
              desc: "Har bir mahsulot 12 oydan 36 oygacha rasmiy servis markazi kafolati bilan.",
              href: "/warranty",
            },
            {
              icon: CreditCard,
              title: "Qulay to'lov va nasiya",
              desc: "Payme, Click, Uzum, terminal, naqd va 12 oylik 0% muddatli to'lov imkoniyati.",
              href: "/catalog",
            },
            {
              icon: MapPin,
              title: `${branches.length} ta rasmiy showroom`,
              desc: "Toshkent, Samarqand va Andijon filiallarimizda mahsulotlarni jonli ko'ring.",
              href: "/stores",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="group rounded-2xl border border-stone-200 bg-white p-6 transition hover:shadow-md hover:border-stone-300"
              >
                <div
                  className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl text-white"
                  style={{ backgroundColor: "var(--season-primary)" }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-bold text-zinc-950 mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  {item.desc}
                </p>
              </Link>
            );
          })}
        </div>

        {/* Social proof bar */}
        <div className="mt-8 rounded-3xl bg-zinc-950 text-white p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-1 text-amber-400 text-xs font-bold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
              <span className="ml-1.5 text-zinc-300">4.9 / 5.0 (12 400+ mamnun oila)</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
              Uyingizni UYBOZOR bilan yangilang
            </h3>
            <p className="text-sm text-zinc-400">
              Mutaxassislarimiz sizga eng mos texnika va uy buyumlarini tanlashda
              bepul maslahat berishadi.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-zinc-950 hover:bg-stone-100 transition"
            >
              Maslahat olish
            </Link>
            <Link
              href="/stores"
              className="rounded-xl border border-zinc-700 px-5 py-3 text-sm font-semibold text-white hover:bg-zinc-900 transition"
            >
              Do&apos;konlar xaritasi
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
