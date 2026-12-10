"use client";

import React from "react";
import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";

export default function FavoritesPage() {
  const { products, favorites } = useStore();
  const favProducts = products.filter((p) => favorites.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-extrabold text-zinc-950">
          Sevimlilar ({favProducts.length})
        </h1>
        <p className="text-sm text-zinc-500 mt-1">
          Yoqtirgan mahsulotlaringiz istalgan qurilmada saqlanib turadi.
        </p>
      </div>

      {favProducts.length === 0 ? (
        <div className="rounded-3xl border border-stone-200 bg-white p-14 text-center max-w-2xl mx-auto">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 text-rose-400">
            <Heart className="h-8 w-8" />
          </div>
          <h2 className="font-display text-xl font-bold text-zinc-900">
            Sevimlilar ro&apos;yxati bo&apos;sh
          </h2>
          <p className="text-sm text-zinc-500 mt-1 mb-6">
            Mahsulot kartochkasidagi yurakcha tugmasini bosib, keyinroq ko&apos;rish
            uchun saqlab qo&apos;ying.
          </p>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold text-white"
            style={{ backgroundColor: "var(--season-primary)" }}
          >
            Katalogni ko&apos;rish <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {favProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
