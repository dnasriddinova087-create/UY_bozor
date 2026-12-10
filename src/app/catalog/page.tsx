"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  X,
  ArrowUpDown,
  PackageX,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";
import { SEASON_VISUALS } from "@/lib/seasons";
import type { SeasonKey } from "@/types/database";

function CatalogContent() {
  const searchParams = useSearchParams();
  const { products, categories, brands } = useStore();

  const initialQuery = searchParams.get("q") || "";
  const initialCategory = searchParams.get("category") || "all";
  const initialSeason = searchParams.get("season") || "all";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [selectedSeason, setSelectedSeason] = useState(initialSeason);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<
    "popular" | "price_asc" | "price_desc" | "rating" | "newest"
  >("popular");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => p.is_active);

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.short_description.toLowerCase().includes(q) ||
          (p.brand_name ?? "").toLowerCase().includes(q) ||
          (p.category_name ?? "").toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q)
      );
    }

    if (selectedCategory !== "all") {
      list = list.filter((p) => p.category_slug === selectedCategory);
    }

    if (selectedBrand !== "all") {
      list = list.filter(
        (p) => (p.brand_name ?? "").toLowerCase() === selectedBrand.toLowerCase()
      );
    }

    if (selectedSeason !== "all") {
      list = list.filter((p) => p.seasonal_tags.includes(selectedSeason));
    }

    if (minPrice) {
      const minVal = Number(minPrice);
      if (!Number.isNaN(minVal)) list = list.filter((p) => p.price >= minVal);
    }

    if (maxPrice) {
      const maxVal = Number(maxPrice);
      if (!Number.isNaN(maxVal)) list = list.filter((p) => p.price <= maxVal);
    }

    if (inStockOnly) {
      list = list.filter((p) => p.stock > 0);
    }

    const sorted = [...list];
    switch (sortBy) {
      case "price_asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        sorted.sort((a, b) => b.rating_avg - a.rating_avg);
        break;
      case "newest":
        sorted.sort(
          (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
        break;
      default:
        sorted.sort((a, b) => Number(b.is_featured) - Number(a.is_featured));
    }

    return sorted;
  }, [
    products,
    query,
    selectedCategory,
    selectedBrand,
    selectedSeason,
    minPrice,
    maxPrice,
    inStockOnly,
    sortBy,
  ]);

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("all");
    setSelectedBrand("all");
    setSelectedSeason("all");
    setMinPrice("");
    setMaxPrice("");
    setInStockOnly(false);
    setSortBy("popular");
  };

  const hasActiveFilters =
    query ||
    selectedCategory !== "all" ||
    selectedBrand !== "all" ||
    selectedSeason !== "all" ||
    minPrice ||
    maxPrice ||
    inStockOnly;

  const FilterPanel = (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <h3 className="font-display text-sm font-bold text-zinc-900 mb-3">
          Kategoriya
        </h3>
        <div className="space-y-1.5">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`w-full text-left rounded-xl px-3 py-2 text-sm transition cursor-pointer ${
              selectedCategory === "all"
                ? "bg-zinc-900 text-white font-semibold"
                : "text-zinc-700 hover:bg-stone-100"
            }`}
          >
            Barcha kategoriyalar
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`w-full text-left rounded-xl px-3 py-2 text-sm transition cursor-pointer ${
                selectedCategory === cat.slug
                  ? "bg-zinc-900 text-white font-semibold"
                  : "text-zinc-700 hover:bg-stone-100"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Brand */}
      <div className="pt-4 border-t border-stone-200">
        <h3 className="font-display text-sm font-bold text-zinc-900 mb-3">
          Brend
        </h3>
        <select
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
          className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
        >
          <option value="all">Barcha brendlar</option>
          {brands.map((b) => (
            <option key={b.id} value={b.name}>
              {b.name} ({b.country})
            </option>
          ))}
        </select>
      </div>

      {/* Price range */}
      <div className="pt-4 border-t border-stone-200">
        <h3 className="font-display text-sm font-bold text-zinc-900 mb-3">
          Narx oralig&apos;i (UZS)
        </h3>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder="Dan"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm focus:border-zinc-900 focus:outline-none"
          />
          <input
            type="number"
            placeholder="Gacha"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm focus:border-zinc-900 focus:outline-none"
          />
        </div>
      </div>

      {/* Season filter */}
      <div className="pt-4 border-t border-stone-200">
        <h3 className="font-display text-sm font-bold text-zinc-900 mb-3">
          Mavsumiy tanlov
        </h3>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setSelectedSeason("all")}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
              selectedSeason === "all"
                ? "bg-zinc-900 text-white"
                : "bg-stone-100 text-zinc-700 hover:bg-stone-200"
            }`}
          >
            Barchasi
          </button>
          {(["winter", "spring", "summer", "autumn"] as SeasonKey[]).map((s) => (
            <button
              key={s}
              onClick={() => setSelectedSeason(s)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                selectedSeason === s
                  ? "bg-zinc-900 text-white"
                  : "bg-stone-100 text-zinc-700 hover:bg-stone-200"
              }`}
            >
              {SEASON_VISUALS[s].particleSymbol}{" "}
              {SEASON_VISUALS[s].labelUz.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>

      {/* In stock */}
      <div className="pt-4 border-t border-stone-200">
        <label className="flex items-center gap-2.5 text-sm font-medium text-zinc-800 cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="h-4 w-4 rounded accent-zinc-900"
          />
          Faqat omborda mavjudlari
        </label>
      </div>

      {hasActiveFilters && (
        <button
          onClick={resetFilters}
          className="w-full rounded-xl border border-stone-300 py-2.5 text-xs font-bold text-zinc-700 hover:bg-stone-100 transition cursor-pointer"
        >
          Filtrlarni tozalash
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
            Mahsulotlar katalogi
          </h1>
          <p className="text-sm text-zinc-500 mt-1">
            {filteredProducts.length} ta mahsulot topildi • Narxlar O&apos;zbek
            so&apos;mida (UZS)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Katalogdan qidirish..."
              className="w-full h-10 rounded-xl border border-stone-200 bg-white pl-9 pr-3 text-sm focus:border-zinc-900 focus:outline-none"
            />
          </div>

          <button
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden inline-flex h-10 items-center gap-2 rounded-xl border border-stone-200 bg-white px-3.5 text-sm font-semibold text-zinc-800"
          >
            <SlidersHorizontal className="h-4 w-4" /> Filtrlar
          </button>

          <div className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 h-10">
            <ArrowUpDown className="h-4 w-4 text-zinc-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="bg-transparent text-sm font-medium text-zinc-800 focus:outline-none cursor-pointer"
            >
              <option value="popular">Ommabop</option>
              <option value="price_asc">Arzonidan qimmatiga</option>
              <option value="price_desc">Qimmatidan arzoniga</option>
              <option value="rating">Yuqori reyting</option>
              <option value="newest">Yangi kelganlar</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block lg:col-span-3 rounded-2xl border border-stone-200 bg-white p-5 sticky top-28">
          {FilterPanel}
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl border border-stone-200 bg-white p-12 text-center">
              <PackageX className="mx-auto h-12 w-12 text-zinc-300 mb-3" />
              <h2 className="font-display text-lg font-bold text-zinc-900">
                Mos mahsulot topilmadi
              </h2>
              <p className="text-sm text-zinc-500 mt-1 mb-5">
                Qidiruv so&apos;zini o&apos;zgartiring yoki filtrlarni tozalang.
              </p>
              <button
                onClick={resetFilters}
                className="rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 cursor-pointer"
              >
                Barcha mahsulotlarni ko&apos;rsatish
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative ml-auto w-full max-w-xs bg-white h-full overflow-y-auto p-5 pb-10 shadow-2xl">
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-stone-200">
              <h2 className="font-display text-lg font-bold">Filtrlar</h2>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="rounded-lg p-1.5 hover:bg-stone-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {FilterPanel}
            <button
              onClick={() => setMobileFilterOpen(false)}
              className="mt-6 w-full rounded-xl py-3 text-sm font-bold text-white"
              style={{ backgroundColor: "var(--season-primary)" }}
            >
              Natijalarni ko&apos;rish ({filteredProducts.length})
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-zinc-500">
          Katalog yuklanmoqda...
        </div>
      }
    >
      <CatalogContent />
    </Suspense>
  );
}
