"use client";

import React from "react";
import Link from "next/link";
import { Package, ArrowRight, MapPin, CreditCard } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import {
  ORDER_STATUS_META,
  PAYMENT_METHOD_LABELS,
  PAYMENT_STATUS_META,
  formatDateUz,
  formatUZS,
} from "@/lib/format";
import type { OrderStatus } from "@/types/database";

const PROGRESS_STEPS: OrderStatus[] = [
  "pending",
  "confirmed",
  "preparing",
  "delivering",
  "delivered",
];

export default function OrdersHistoryPage() {
  const { orders } = useStore();

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="flex items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-zinc-950">
            Buyurtmalar tarixi
          </h1>
          <p className="text-sm text-zinc-500 mt-1">
            Barcha buyurtmalaringiz holatini real vaqtda kuzating.
          </p>
        </div>
        <Link
          href="/catalog"
          className="hidden sm:inline-flex items-center gap-1.5 text-sm font-bold hover:underline"
          style={{ color: "var(--season-primary)" }}
        >
          Yangi buyurtma <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-3xl border border-stone-200 bg-white p-14 text-center">
          <Package className="mx-auto h-12 w-12 text-zinc-300 mb-3" />
          <h2 className="font-display text-lg font-bold text-zinc-900">
            Hali buyurtmalar mavjud emas
          </h2>
          <Link
            href="/catalog"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-bold text-white"
          >
            Xaridni boshlash <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => {
            const st = ORDER_STATUS_META[order.status];
            const pst = PAYMENT_STATUS_META[order.payment_status];
            const stepIndex = PROGRESS_STEPS.indexOf(order.status);

            return (
              <article
                key={order.id}
                className="rounded-3xl border border-stone-200 bg-white p-5 sm:p-6 space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-100">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-sm font-extrabold text-zinc-950">
                        {order.order_number}
                      </span>
                      <span
                        className="rounded-full px-2.5 py-0.5 text-xs font-bold"
                        style={{ backgroundColor: st.bg, color: st.color }}
                      >
                        {st.label}
                      </span>
                      <span
                        className="rounded-full px-2.5 py-0.5 text-xs font-semibold"
                        style={{ backgroundColor: pst.bg, color: pst.color }}
                      >
                        {pst.label}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500 mt-1">
                      {formatDateUz(order.created_at)} • {order.customer_name} (
                      {order.customer_phone})
                    </p>
                  </div>

                  <p className="font-display text-xl font-extrabold text-zinc-950">
                    {formatUZS(order.total_amount)}
                  </p>
                </div>

                {/* Progress Bar */}
                {stepIndex >= 0 && (
                  <div className="grid grid-cols-5 gap-1.5">
                    {PROGRESS_STEPS.map((s, idx) => (
                      <div key={s} className="space-y-1">
                        <div
                          className="h-1.5 rounded-full transition-colors"
                          style={{
                            backgroundColor:
                              idx <= stepIndex
                                ? "var(--season-primary)"
                                : "#E7E5E4",
                          }}
                        />
                        <p className="text-[10px] sm:text-[11px] font-medium text-zinc-500 truncate">
                          {ORDER_STATUS_META[s].label}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Items */}
                <div className="space-y-2.5">
                  {order.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 rounded-xl bg-stone-50/70 p-2.5"
                    >
                      <img
                        src={item.product_image || "/images/products/refrigerator.jpg"}
                        alt={item.product_name}
                        className="h-12 w-12 rounded-lg object-cover bg-white shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-zinc-900 truncate">
                          {item.product_name}
                        </p>
                        <p className="text-xs text-zinc-500">
                          {item.quantity} dona × {formatUZS(item.unit_price)}
                        </p>
                      </div>
                      <span className="text-sm font-bold text-zinc-900 shrink-0">
                        {formatUZS(item.total_price)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-500 pt-2 border-t border-stone-100">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {order.delivery_type === "pickup"
                      ? `Olib ketish: ${order.delivery_address?.branch_name || "Filial"}`
                      : `${order.delivery_address?.city || ""}, ${order.delivery_address?.street || ""}`}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CreditCard className="h-3.5 w-3.5" />
                    {PAYMENT_METHOD_LABELS[order.payment_method]}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
