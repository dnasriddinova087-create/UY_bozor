"use client";

import React from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Star, Check } from "lucide-react";
import type { Product } from "@/types/database";
import { useStore } from "@/context/StoreContext";
import {
  formatUZS,
  getDiscountPercent,
  getMonthlyInstallment,
} from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleFavorite, favorites, cart } = useStore();

  const isFav = favorites.includes(product.id);
  const inCart = cart.some((i) => i.product.id === product.id);
  const discount = getDiscountPercent(product.price, product.compare_at_price);
  const monthly = getMonthlyInstallment(product.price, 12);

  return (
    <article className="group flex flex-col rounded-2xl border border-stone-200/90 bg-white overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-900/5">
      {/* Image Canvas */}
      <div className="relative aspect-square bg-[#F4F3F0] overflow-hidden">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <img
            src={product.image_url}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          {discount > 0 && (
            <span className="rounded-lg bg-rose-600 px-2 py-0.5 text-[11px] font-bold text-white shadow-sm">
              -{discount}%
            </span>
          )}
          {product.is_seasonal && (
            <span
              className="rounded-lg px-2 py-0.5 text-[11px] font-semibold text-white shadow-sm"
              style={{ backgroundColor: "var(--season-primary)" }}
            >
              Mavsumiy
            </span>
          )}
        </div>

        {/* Favorite Button */}
        <button
          onClick={() => toggleFavorite(product.id)}
          aria-label={isFav ? "Sevimlilardan olish" : "Sevimlilarga qo'shish"}
          className={`absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm shadow-sm transition cursor-pointer ${
            isFav
              ? "text-rose-500 scale-105"
              : "text-zinc-500 hover:text-rose-500 hover:bg-white"
          }`}
        >
          <Heart className={`h-4 w-4 ${isFav ? "fill-current" : ""}`} />
        </button>

        {/* Stock pill */}
        {product.stock <= 5 && product.stock > 0 && (
          <span className="absolute bottom-3 left-3 rounded-lg bg-amber-50/95 border border-amber-200 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
            Atigi {product.stock} dona qoldi
          </span>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 mb-1.5">
          <span className="font-medium truncate">
            {product.brand_name || product.category_name}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-zinc-700 shrink-0">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {product.rating_avg.toFixed(1)}
          </span>
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="font-display text-sm sm:text-[15px] font-bold text-zinc-900 leading-snug line-clamp-2 hover:underline min-h-[2.5rem]"
        >
          {product.name}
        </Link>

        {/* Installment hint */}
        <p className="mt-2 inline-flex w-fit items-center rounded-md bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-zinc-700">
          Oyiga {formatUZS(monthly)} × 12 oy
        </p>

        {/* Pricing + CTA */}
        <div className="mt-auto pt-4 flex items-end justify-between gap-2">
          <div className="min-w-0">
            {product.compare_at_price && product.compare_at_price > product.price && (
              <p className="text-xs text-zinc-400 line-through">
                {formatUZS(product.compare_at_price)}
              </p>
            )}
            <p className="font-display text-base sm:text-lg font-extrabold text-zinc-950 tracking-tight truncate">
              {formatUZS(product.price)}
            </p>
          </div>

          <button
            onClick={() => addToCart(product, 1)}
            disabled={product.stock <= 0}
            className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition cursor-pointer shrink-0 ${
              product.stock <= 0
                ? "bg-stone-200 text-zinc-400 cursor-not-allowed"
                : inCart
                ? "bg-emerald-600 text-white hover:bg-emerald-700"
                : "bg-zinc-900 text-white hover:opacity-90"
            }`}
            style={
              !inCart && product.stock > 0
                ? { backgroundColor: "var(--season-primary)" }
                : undefined
            }
          >
            {inCart ? (
              <>
                <Check className="h-4 w-4" /> Savatda
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" /> Savatga
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
