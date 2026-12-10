"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Truck,
  Store,
  CreditCard,
  Tag,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatUZS, PAYMENT_METHOD_LABELS } from "@/lib/format";
import type { Order, PaymentMethod } from "@/types/database";

const UZ_REGIONS = [
  "Toshkent shahri",
  "Toshkent viloyati",
  "Samarqand viloyati",
  "Buxoro viloyati",
  "Andijon viloyati",
  "Farg'ona viloyati",
  "Namangan viloyati",
  "Qashqadaryo viloyati",
  "Surxondaryo viloyati",
  "Xorazm viloyati",
  "Navoiy viloyati",
  "Jizzax viloyati",
  "Sirdaryo viloyati",
  "Qoraqalpog'iston Respublikasi",
];

export default function CheckoutPage() {
  const {
    cart,
    cartSubtotal,
    branches,
    user,
    addresses,
    validateCoupon,
    placeOrder,
  } = useStore();

  const defaultAddr = addresses.find((a) => a.is_default) ?? addresses[0];

  const [fullName, setFullName] = useState(user?.full_name || "");
  const [phone, setPhone] = useState(user?.phone || "+998 ");
  const [email, setEmail] = useState(user?.email || "");
  const [deliveryType, setDeliveryType] = useState<"courier" | "pickup">(
    "courier"
  );
  const [branchId, setBranchId] = useState(branches[0]?.id || "");
  const [region, setRegion] = useState(defaultAddr?.region || "Toshkent shahri");
  const [city, setCity] = useState(defaultAddr?.city || "Toshkent");
  const [district, setDistrict] = useState(defaultAddr?.district || "");
  const [street, setStreet] = useState(defaultAddr?.street || "");
  const [apartment, setApartment] = useState(defaultAddr?.apartment || "");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cash");

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discount: number;
    message: string;
  } | null>(null);
  const [couponError, setCouponError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  const deliveryFee =
    deliveryType === "pickup" || cartSubtotal >= 2000000 ? 0 : 45000;
  const discount = appliedCoupon?.discount ?? 0;
  const grandTotal = Math.max(0, cartSubtotal - discount + deliveryFee);

  const handleApplyCoupon = () => {
    const res = validateCoupon(couponInput, cartSubtotal);
    if (res.valid) {
      setAppliedCoupon({
        code: couponInput.trim().toUpperCase(),
        discount: res.discount,
        message: res.message,
      });
      setCouponError("");
    } else {
      setAppliedCoupon(null);
      setCouponError(res.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0 || submitting) return;
    setSubmitting(true);
    try {
      const selectedBranch = branches.find((b) => b.id === branchId);
      const order = await placeOrder({
        customer_name: fullName.trim(),
        customer_phone: phone.trim(),
        customer_email: email.trim() || undefined,
        delivery_type: deliveryType,
        payment_method: paymentMethod,
        branch_id: deliveryType === "pickup" ? branchId : null,
        delivery_address:
          deliveryType === "pickup"
            ? {
                branch_name: selectedBranch?.name,
                city: selectedBranch?.city,
                street: selectedBranch?.address,
              }
            : { region, city, district, street, apartment },
        coupon_code: appliedCoupon?.code,
        notes,
      });
      setCompletedOrder(order);
    } finally {
      setSubmitting(false);
    }
  };

  if (completedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="rounded-3xl border border-stone-200 bg-white p-8 sm:p-12 shadow-xl space-y-5">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-zinc-950">
            Buyurtmangiz qabul qilindi!
          </h1>
          <p className="text-sm text-zinc-600">
            Buyurtma raqami:{" "}
            <strong className="font-mono text-zinc-950">
              {completedOrder.order_number}
            </strong>
          </p>
          <div className="rounded-2xl bg-stone-50 p-4 text-left text-sm space-y-1.5">
            <p>
              <span className="text-zinc-500">Mijoz:</span>{" "}
              <strong>{completedOrder.customer_name}</strong>
            </p>
            <p>
              <span className="text-zinc-500">Telefon:</span>{" "}
              <strong>{completedOrder.customer_phone}</strong>
            </p>
            <p>
              <span className="text-zinc-500">To&apos;lov usuli:</span>{" "}
              <strong>
                {PAYMENT_METHOD_LABELS[completedOrder.payment_method]}
              </strong>
            </p>
            <p>
              <span className="text-zinc-500">Jami summa:</span>{" "}
              <strong className="text-base">
                {formatUZS(completedOrder.total_amount)}
              </strong>
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/orders"
              className="rounded-xl px-6 py-3 text-sm font-bold text-white"
              style={{ backgroundColor: "var(--season-primary)" }}
            >
              Buyurtmalarimni kuzatish
            </Link>
            <Link
              href="/catalog"
              className="rounded-xl border border-stone-300 px-6 py-3 text-sm font-bold text-zinc-800 hover:bg-stone-50"
            >
              Xaridni davom ettirish
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center space-y-4">
        <ShoppingBag className="mx-auto h-12 w-12 text-zinc-300" />
        <h1 className="font-display text-2xl font-bold text-zinc-900">
          Buyurtma berish uchun savatchaga mahsulot qo&apos;shing
        </h1>
        <Link
          href="/catalog"
          className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-6 py-3 text-sm font-bold text-white"
        >
          Katalogga o&apos;tish <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <h1 className="font-display text-3xl font-extrabold text-zinc-950 mb-8">
        Buyurtmani rasmiylashtirish
      </h1>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {/* Left Form Steps */}
        <div className="lg:col-span-8 space-y-6">
          {/* Step 1: Contact */}
          <section className="rounded-3xl border border-stone-200 bg-white p-6 space-y-4">
            <h2 className="font-display text-lg font-extrabold text-zinc-950">
              1. Xaridor ma&apos;lumotlari
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                  Ism va familiya *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Masalan: Azizbek Rahimov"
                  className="w-full h-11 rounded-xl border border-stone-200 px-3.5 text-sm focus:border-zinc-900 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                  Telefon raqam *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+998 90 123 45 67"
                  className="w-full h-11 rounded-xl border border-stone-200 px-3.5 text-sm focus:border-zinc-900 focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                  Elektron pochta (ixtiyoriy — chek uchun)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="siz@mail.uz"
                  className="w-full h-11 rounded-xl border border-stone-200 px-3.5 text-sm focus:border-zinc-900 focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* Step 2: Delivery */}
          <section className="rounded-3xl border border-stone-200 bg-white p-6 space-y-4">
            <h2 className="font-display text-lg font-extrabold text-zinc-950">
              2. Yetkazib berish usuli
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setDeliveryType("courier")}
                className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition cursor-pointer ${
                  deliveryType === "courier"
                    ? "border-zinc-900 bg-stone-50"
                    : "border-stone-200 hover:bg-stone-50/50"
                }`}
              >
                <Truck className="h-5 w-5 mt-0.5 text-zinc-900 shrink-0" />
                <div>
                  <p className="font-bold text-sm text-zinc-950">
                    Kuryer orqali yetkazish
                  </p>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    2 mln so&apos;mdan yuqori bepul, aks holda 45 000 so&apos;m
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setDeliveryType("pickup")}
                className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition cursor-pointer ${
                  deliveryType === "pickup"
                    ? "border-zinc-900 bg-stone-50"
                    : "border-stone-200 hover:bg-stone-50/50"
                }`}
              >
                <Store className="h-5 w-5 mt-0.5 text-zinc-900 shrink-0" />
                <div>
                  <p className="font-bold text-sm text-zinc-950">
                    Filialdan olib ketish
                  </p>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    Mutlaqo bepul • 1 soatda tayyor
                  </p>
                </div>
              </button>
            </div>

            {deliveryType === "courier" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                    Viloyat / Shahar *
                  </label>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="w-full h-11 rounded-xl border border-stone-200 bg-white px-3.5 text-sm focus:border-zinc-900 focus:outline-none"
                  >
                    {UZ_REGIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                    Tuman / Shahar *
                  </label>
                  <input
                    type="text"
                    required
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="Masalan: Chilonzor tumani"
                    className="w-full h-11 rounded-xl border border-stone-200 px-3.5 text-sm focus:border-zinc-900 focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                    Ko&apos;cha, uy va xonadon *
                  </label>
                  <input
                    type="text"
                    required
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    placeholder="Bunyodkor shoh ko'chasi 24-uy"
                    className="w-full h-11 rounded-xl border border-stone-200 px-3.5 text-sm focus:border-zinc-900 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                    Xonadon / Qavat
                  </label>
                  <input
                    type="text"
                    value={apartment}
                    onChange={(e) => setApartment(e.target.value)}
                    placeholder="14-xonadon, 3-qavat"
                    className="w-full h-11 rounded-xl border border-stone-200 px-3.5 text-sm focus:border-zinc-900 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                    Shahar
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full h-11 rounded-xl border border-stone-200 px-3.5 text-sm focus:border-zinc-900 focus:outline-none"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-2.5 pt-2">
                {branches.map((b) => (
                  <label
                    key={b.id}
                    className={`flex items-start gap-3 rounded-xl border p-3.5 cursor-pointer ${
                      branchId === b.id
                        ? "border-zinc-900 bg-stone-50"
                        : "border-stone-200"
                    }`}
                  >
                    <input
                      type="radio"
                      name="branch"
                      checked={branchId === b.id}
                      onChange={() => setBranchId(b.id)}
                      className="mt-1 accent-zinc-900"
                    />
                    <div className="text-sm">
                      <p className="font-bold text-zinc-900">{b.name}</p>
                      <p className="text-xs text-zinc-500">
                        {b.address} • {b.working_hours}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
            )}
          </section>

          {/* Step 3: Payment */}
          <section className="rounded-3xl border border-stone-200 bg-white p-6 space-y-4">
            <h2 className="font-display text-lg font-extrabold text-zinc-950 flex items-center gap-2">
              <CreditCard className="h-5 w-5" /> 3. To&apos;lov usuli
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(Object.keys(PAYMENT_METHOD_LABELS) as PaymentMethod[]).map(
                (method) => (
                  <label
                    key={method}
                    className={`flex items-center gap-3 rounded-xl border p-3.5 text-sm font-medium cursor-pointer transition ${
                      paymentMethod === method
                        ? "border-zinc-900 bg-stone-50 font-semibold"
                        : "border-stone-200 hover:bg-stone-50/60"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === method}
                      onChange={() => setPaymentMethod(method)}
                      className="accent-zinc-900"
                    />
                    <span>{PAYMENT_METHOD_LABELS[method]}</span>
                  </label>
                )
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                Buyurtma uchun izoh (ixtiyoriy)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Masalan: Kechqurun soat 18:00 dan keyin olib keling"
                className="w-full rounded-xl border border-stone-200 p-3 text-sm focus:border-zinc-900 focus:outline-none"
              />
            </div>
          </section>
        </div>

        {/* Right Summary */}
        <aside className="lg:col-span-4 rounded-3xl border border-stone-200 bg-white p-6 space-y-5 sticky top-28">
          <h2 className="font-display text-lg font-extrabold text-zinc-950">
            Buyurtma tarkibi
          </h2>

          <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
            {cart.map(({ product, quantity }) => (
              <div key={product.id} className="flex items-center gap-3">
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="h-12 w-12 rounded-lg object-cover bg-stone-100 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-zinc-900 truncate">
                    {product.name}
                  </p>
                  <p className="text-xs text-zinc-500">
                    {quantity} × {formatUZS(product.price)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Promo code */}
          <div className="pt-3 border-t border-stone-100 space-y-2">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-zinc-700">
              <Tag className="h-3.5 w-3.5" /> Promokod (masalan: UYBOZOR10, QISH2026)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Promokod"
                className="flex-1 h-10 rounded-xl border border-stone-200 px-3 text-sm uppercase focus:border-zinc-900 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleApplyCoupon}
                className="rounded-xl bg-zinc-900 px-4 text-xs font-bold text-white hover:bg-zinc-800 cursor-pointer"
              >
                Qo&apos;llash
              </button>
            </div>
            {appliedCoupon && (
              <p className="text-xs text-emerald-700 font-medium">
                {appliedCoupon.message}
              </p>
            )}
            {couponError && (
              <p className="text-xs text-rose-600 font-medium">{couponError}</p>
            )}
          </div>

          {/* Totals */}
          <div className="space-y-2 text-sm pt-3 border-t border-stone-200">
            <div className="flex justify-between text-zinc-600">
              <span>Mahsulotlar</span>
              <span>{formatUZS(cartSubtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-700 font-medium">
                <span>Chegirma ({appliedCoupon?.code})</span>
                <span>-{formatUZS(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-zinc-600">
              <span>Yetkazib berish</span>
              <span>{deliveryFee === 0 ? "Bepul" : formatUZS(deliveryFee)}</span>
            </div>
            <div className="flex justify-between items-baseline pt-3 border-t border-stone-200">
              <span className="font-bold text-zinc-900">Jami to&apos;lov</span>
              <span className="font-display text-2xl font-extrabold text-zinc-950">
                {formatUZS(grandTotal)}
              </span>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full h-12 rounded-2xl text-sm font-bold text-white shadow-md hover:opacity-95 transition cursor-pointer disabled:opacity-60"
            style={{ backgroundColor: "var(--season-primary)" }}
          >
            {submitting ? "Saqlanmoqda..." : "Buyurtmani tasdiqlash"}
          </button>
        </aside>
      </form>
    </div>
  );
}
