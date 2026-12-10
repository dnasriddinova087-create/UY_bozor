"use client";

import React from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Trash2,
  Minus,
  Plus,
  ArrowRight,
  Truck,
  ShieldCheck,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatUZS } from "@/lib/format";

const FREE_DELIVERY_THRESHOLD = 2000000;

export default function CartPage() {
  const { cart, cartSubtotal, updateCartQuantity, removeFromCart, clearCart } =
    useStore();

  const deliveryFee =
    cart.length === 0 || cartSubtotal >= FREE_DELIVERY_THRESHOLD ? 0 : 45000;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - cartSubtotal);

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-stone-100 text-zinc-400">
          <ShoppingBag className="h-9 w-9" />
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-zinc-950">
          Savatchangiz hozircha bo&apos;sh
        </h1>
        <p className="text-sm text-zinc-500 mt-2 mb-7">
          Katalogdan uyingiz uchun kerakli texnika va buyumlarni tanlang.
        </p>
        <Link
          href="/catalog"
          className="inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold text-white shadow-sm"
          style={{ backgroundColor: "var(--season-primary)" }}
        >
          Katalogga o&apos;tish <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="flex items-center justify-between gap-4 mb-7">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-zinc-950">
            Savatcha
          </h1>
          <p className="text-sm text-zinc-500 mt-0.5">
            {cart.reduce((s, i) => s + i.quantity, 0)} ta mahsulot tanlangan
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs font-semibold text-zinc-500 hover:text-rose-600 transition cursor-pointer"
        >
          Savatchani tozalash
        </button>
      </div>

      {/* Free delivery progress */}
      <div className="mb-6 rounded-2xl border border-stone-200 bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-sm">
          <Truck className="h-5 w-5 text-emerald-600 shrink-0" />
          {remainingForFree === 0 ? (
            <span className="font-semibold text-emerald-700">
              Tabriklaymiz! Buyurtmangiz uchun yetkazib berish mutlaqo BEPUL!
            </span>
          ) : (
            <span className="text-zinc-700">
              Bepul yetkazib berish uchun yana{" "}
              <strong className="text-zinc-950">
                {formatUZS(remainingForFree)}
              </strong>{" "}
              lik mahsulot qo&apos;shing
            </span>
          )}
        </div>
        <div className="w-full sm:w-48 h-2 rounded-full bg-stone-100 overflow-hidden">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all"
            style={{
              width: `${Math.min(100, (cartSubtotal / FREE_DELIVERY_THRESHOLD) * 100)}%`,
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Cart Items */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map(({ product, quantity }) => (
            <div
              key={product.id}
              className="flex flex-col sm:flex-row gap-4 rounded-2xl border border-stone-200 bg-white p-4 sm:p-5"
            >
              <Link
                href={`/products/${product.slug}`}
                className="h-28 w-28 rounded-xl bg-stone-100 overflow-hidden shrink-0"
              >
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </Link>

              <div className="flex-1 min-w-0 flex flex-col justify-between">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-zinc-500">
                      {product.brand_name} • {product.sku}
                    </p>
                    <Link
                      href={`/products/${product.slug}`}
                      className="font-display text-base font-bold text-zinc-900 hover:underline line-clamp-2"
                    >
                      {product.name}
                    </Link>
                  </div>
                  <button
                    onClick={() => removeFromCart(product.id)}
                    className="rounded-lg p-1.5 text-zinc-400 hover:bg-rose-50 hover:text-rose-600 transition cursor-pointer"
                    aria-label="O'chirish"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center rounded-xl border border-stone-200 bg-stone-50 h-9">
                    <button
                      onClick={() =>
                        updateCartQuantity(product.id, quantity - 1)
                      }
                      className="px-3 h-full text-zinc-700 hover:bg-stone-100 rounded-l-xl cursor-pointer"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-9 text-center text-sm font-bold">
                      {quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateCartQuantity(
                          product.id,
                          Math.min(product.stock || 99, quantity + 1)
                        )
                      }
                      className="px-3 h-full text-zinc-700 hover:bg-stone-100 rounded-r-xl cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-zinc-400">
                      {formatUZS(product.price)} × {quantity}
                    </p>
                    <p className="font-display text-lg font-extrabold text-zinc-950">
                      {formatUZS(product.price * quantity)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Card */}
        <aside className="lg:col-span-4 rounded-3xl border border-stone-200 bg-white p-6 space-y-5 sticky top-28">
          <h2 className="font-display text-lg font-extrabold text-zinc-950">
            Buyurtma xulosasi
          </h2>

          <div className="space-y-2.5 text-sm">
            <div className="flex justify-between text-zinc-600">
              <span>Mahsulotlar summasi</span>
              <span className="font-semibold text-zinc-900">
                {formatUZS(cartSubtotal)}
              </span>
            </div>
            <div className="flex justify-between text-zinc-600">
              <span>Yetkazib berish</span>
              <span className="font-semibold text-emerald-700">
                {deliveryFee === 0 ? "Bepul" : formatUZS(deliveryFee)}
              </span>
            </div>
            <div className="pt-3 border-t border-stone-200 flex justify-between items-baseline">
              <span className="font-bold text-zinc-900">Jami to&apos;lov</span>
              <span className="font-display text-2xl font-extrabold text-zinc-950">
                {formatUZS(cartSubtotal + deliveryFee)}
              </span>
            </div>
          </div>

          <Link
            href="/checkout"
            className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-2xl text-sm font-bold text-white shadow-sm hover:opacity-95 transition"
            style={{ backgroundColor: "var(--season-primary)" }}
          >
            Buyurtmani rasmiylashtirish <ArrowRight className="h-4 w-4" />
          </Link>

          <p className="flex items-center justify-center gap-1.5 text-xs text-zinc-500">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            Rasmiy chek va kafolat taloni taqdim etiladi
          </p>
        </aside>
      </div>
    </div>
  );
}
