"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { CategoryIcon } from "@/components/CategoryIcon";
import { formatUZS } from "@/lib/format";

export default function CategoriesPage() {
  const { categories, products } = useStore();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="max-w-2xl mb-10">
        <p
          className="text-xs font-bold uppercase tracking-widest mb-1.5"
          style={{ color: "var(--season-primary)" }}
        >
          UYBOZOR Assortimenti
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
          Barcha kategoriyalar
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 mt-2">
          Katta va kichik maishiy texnikadan tortib zamonaviy uy dekorlarigacha —
          uyingiz uchun kerakli barcha bo&apos;limlar bir joyda.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories
          .filter((c) => c.is_active)
          .map((cat) => {
            const catProducts = products.filter(
              (p) =>
                p.is_active &&
                (p.category_id === cat.id || p.category_slug === cat.slug)
            );
            const minPrice = catProducts.length
              ? Math.min(...catProducts.map((p) => p.price))
              : 0;

            return (
              <div
                key={cat.id}
                className="group overflow-hidden rounded-3xl border border-stone-200 bg-white transition hover:shadow-xl hover:-translate-y-1 flex flex-col"
              >
                <div className="relative h-52 overflow-hidden bg-stone-100">
                  <img
                    src={cat.image_url}
                    alt={cat.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white">
                    <div>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 backdrop-blur-md mb-2">
                        <CategoryIcon name={cat.icon} className="h-5 w-5" />
                      </span>
                      <h2 className="font-display text-xl font-extrabold">
                        {cat.name}
                      </h2>
                    </div>
                    <span className="rounded-full bg-white/20 backdrop-blur-md px-3 py-1 text-xs font-semibold">
                      {catProducts.length} ta
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-sm text-zinc-600 leading-relaxed mb-4">
                    {cat.description}
                  </p>

                  {catProducts.length > 0 && (
                    <div className="space-y-1.5 mb-5">
                      {catProducts.slice(0, 3).map((p) => (
                        <Link
                          key={p.id}
                          href={`/products/${p.slug}`}
                          className="flex items-center justify-between text-xs py-1 text-zinc-700 hover:text-zinc-950 border-b border-stone-100 last:border-0"
                        >
                          <span className="truncate pr-3 font-medium">
                            {p.name}
                          </span>
                          <span className="font-bold shrink-0">
                            {formatUZS(p.price)}
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}

                  <div className="mt-auto flex items-center justify-between pt-3 border-t border-stone-100">
                    <span className="text-xs text-zinc-500">
                      {minPrice > 0 ? `${formatUZS(minPrice)} dan` : "Tez kunda"}
                    </span>
                    <Link
                      href={`/catalog?category=${cat.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold hover:underline"
                      style={{ color: "var(--season-primary)" }}
                    >
                      Katalogga o&apos;tish <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}
