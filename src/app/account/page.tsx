"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  User,
  LogOut,
  Package,
  Heart,
  MapPin,
  ShieldCheck,
  Plus,
  Trash2,
  Award,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ROLE_LABELS, formatUZS } from "@/lib/format";

export default function AccountPage() {
  const {
    user,
    isAdmin,
    isLiveSupabase,
    orders,
    favorites,
    addresses,
    signIn,
    signUp,
    signOut,
    updateProfile,
    addAddress,
    deleteAddress,
  } = useStore();

  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("+998 ");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Profile edit
  const [editName, setEditName] = useState(user?.full_name || "");
  const [editPhone, setEditPhone] = useState(user?.phone || "");

  // New Address
  const [showAddrForm, setShowAddrForm] = useState(false);
  const [addrLabel, setAddrLabel] = useState("Uy");
  const [addrCity, setAddrCity] = useState("Toshkent");
  const [addrDistrict, setAddrDistrict] = useState("");
  const [addrStreet, setAddrStreet] = useState("");

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res =
        mode === "login"
          ? await signIn(email, password)
          : await signUp({ full_name: fullName, phone, email, password });
      if (!res.ok) setError(res.error || "Xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-12 sm:py-16">
        <div className="rounded-3xl border border-stone-200 bg-white p-7 sm:p-9 shadow-xl space-y-6">
          <div className="text-center space-y-1.5">
            <h1 className="font-display text-2xl font-extrabold text-zinc-950">
              {mode === "login"
                ? "Shaxsiy kabinetga kirish"
                : "Yangi hisob yaratish"}
            </h1>
            <p className="text-xs sm:text-sm text-zinc-500">
              Buyurtmalar, bonus ballar va sevimli mahsulotlaringizni boshqaring
            </p>
          </div>

          <div className="grid grid-cols-2 rounded-xl bg-stone-100 p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setError("");
              }}
              className={`rounded-lg py-2 transition cursor-pointer ${
                mode === "login"
                  ? "bg-white text-zinc-950 shadow-sm"
                  : "text-zinc-500"
              }`}
            >
              Kirish
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("register");
                setError("");
              }}
              className={`rounded-lg py-2 transition cursor-pointer ${
                mode === "register"
                  ? "bg-white text-zinc-950 shadow-sm"
                  : "text-zinc-500"
              }`}
            >
              Ro&apos;yxatdan o&apos;tish
            </button>
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            {mode === "register" && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-zinc-600 mb-1">
                    Ism va familiya
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Dilnoza Karimova"
                    className="w-full h-11 rounded-xl border border-stone-200 px-3.5 text-sm focus:border-zinc-900 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-600 mb-1">
                    Telefon raqam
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
              </>
            )}

            <div>
              <label className="block text-xs font-semibold text-zinc-600 mb-1">
                Elektron pochta
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="siz@mail.uz"
                className="w-full h-11 rounded-xl border border-stone-200 px-3.5 text-sm focus:border-zinc-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-600 mb-1">
                Parol
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Kamida 6 ta belgi"
                className="w-full h-11 rounded-xl border border-stone-200 px-3.5 text-sm focus:border-zinc-900 focus:outline-none"
              />
            </div>

            {error && (
              <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-xl text-sm font-bold text-white shadow-sm hover:opacity-95 transition cursor-pointer"
              style={{ backgroundColor: "var(--season-primary)" }}
            >
              {loading
                ? "Kuting..."
                : mode === "login"
                ? "Tizimga kirish"
                : "Hisob yaratish"}
            </button>
          </form>

          {!isLiveSupabase && (
            <div className="rounded-2xl bg-stone-50 border border-stone-200 p-3.5 text-xs text-zinc-600 space-y-2">
              <p className="font-bold text-zinc-800">
                Tezkor sinov kirishi (Mahalliy rejim):
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => signIn("admin@uybozor.uz", "admin123")}
                  className="rounded-lg bg-zinc-900 px-3 py-1.5 font-semibold text-white cursor-pointer"
                >
                  Admin sifatida kirish
                </button>
                <button
                  type="button"
                  onClick={() => signIn("mijoz@uybozor.uz", "mijoz123")}
                  className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 font-semibold text-zinc-800 cursor-pointer"
                >
                  Mijoz sifatida kirish
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  const userOrders = orders.filter(
    (o) =>
      o.profile_id === user.id ||
      o.customer_email?.toLowerCase() === user.email.toLowerCase() ||
      isAdmin
  );
  const totalSpent = userOrders.reduce((s, o) => s + o.total_amount, 0);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-zinc-950 text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <div
            className="flex h-16 w-16 items-center justify-center rounded-2xl text-white font-display text-2xl font-extrabold"
            style={{ backgroundColor: "var(--season-primary)" }}
          >
            {(user.full_name || "U")[0].toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-2xl font-extrabold">
                {user.full_name}
              </h1>
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold">
                {ROLE_LABELS[user.role] || user.role}
              </span>
            </div>
            <p className="text-sm text-zinc-400">
              {user.email} {user.phone ? `• ${user.phone}` : ""}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {isAdmin && (
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-zinc-950 hover:bg-amber-400 transition"
            >
              <ShieldCheck className="h-4 w-4" /> Admin panel
            </Link>
          )}
          <button
            onClick={() => signOut()}
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 px-4 py-2.5 text-sm font-semibold text-zinc-200 hover:bg-zinc-900 transition cursor-pointer"
          >
            <LogOut className="h-4 w-4" /> Chiqish
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          href="/orders"
          className="rounded-2xl border border-stone-200 bg-white p-5 flex items-center gap-4 hover:shadow-md transition"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
            <Package className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs text-zinc-500">Buyurtmalarim</p>
            <p className="font-display text-2xl font-extrabold text-zinc-950">
              {userOrders.length} ta
            </p>
          </div>
        </Link>

        <Link
          href="/favorites"
          className="rounded-2xl border border-stone-200 bg-white p-5 flex items-center gap-4 hover:shadow-md transition"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
            <Heart className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs text-zinc-500">Sevimli mahsulotlar</p>
            <p className="font-display text-2xl font-extrabold text-zinc-950">
              {favorites.length} ta
            </p>
          </div>
        </Link>

        <div className="rounded-2xl border border-stone-200 bg-white p-5 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <Award className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs text-zinc-500">Bonus keshbek (1%)</p>
            <p className="font-display text-xl font-extrabold text-zinc-950">
              {formatUZS(Math.round(totalSpent * 0.01) + 10000)}
            </p>
          </div>
        </div>
      </div>

      {/* Profile & Addresses */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-3xl border border-stone-200 bg-white p-6 space-y-4">
          <h2 className="font-display text-lg font-extrabold text-zinc-950 flex items-center gap-2">
            <User className="h-5 w-5" /> Profil ma&apos;lumotlari
          </h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateProfile({
                full_name: editName || user.full_name,
                phone: editPhone || user.phone,
              });
            }}
            className="space-y-3.5"
          >
            <div>
              <label className="block text-xs font-semibold text-zinc-600 mb-1">
                To&apos;liq ism
              </label>
              <input
                type="text"
                value={editName || user.full_name}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full h-11 rounded-xl border border-stone-200 px-3.5 text-sm focus:border-zinc-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-600 mb-1">
                Telefon raqam
              </label>
              <input
                type="tel"
                value={editPhone || user.phone}
                onChange={(e) => setEditPhone(e.target.value)}
                className="w-full h-11 rounded-xl border border-stone-200 px-3.5 text-sm focus:border-zinc-900 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl px-5 py-2.5 text-sm font-bold text-white cursor-pointer"
              style={{ backgroundColor: "var(--season-primary)" }}
            >
              Saqlash
            </button>
          </form>
        </section>

        <section className="rounded-3xl border border-stone-200 bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-extrabold text-zinc-950 flex items-center gap-2">
              <MapPin className="h-5 w-5" /> Saqlangan manzillar
            </h2>
            <button
              onClick={() => setShowAddrForm((v) => !v)}
              className="inline-flex items-center gap-1 rounded-lg bg-stone-100 px-3 py-1.5 text-xs font-bold text-zinc-800 hover:bg-stone-200 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" /> Qo&apos;shish
            </button>
          </div>

          {showAddrForm && (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await addAddress({
                  label: addrLabel,
                  region: addrCity,
                  city: addrCity,
                  district: addrDistrict,
                  street: addrStreet,
                  is_default: addresses.length === 0,
                });
                setAddrDistrict("");
                setAddrStreet("");
                setShowAddrForm(false);
              }}
              className="rounded-2xl bg-stone-50 p-4 space-y-2.5 border border-stone-200"
            >
              <div className="grid grid-cols-2 gap-2">
                <input
                  required
                  placeholder="Nomi (Uy, Ofis)"
                  value={addrLabel}
                  onChange={(e) => setAddrLabel(e.target.value)}
                  className="h-10 rounded-xl border border-stone-200 bg-white px-3 text-xs"
                />
                <input
                  required
                  placeholder="Shahar"
                  value={addrCity}
                  onChange={(e) => setAddrCity(e.target.value)}
                  className="h-10 rounded-xl border border-stone-200 bg-white px-3 text-xs"
                />
              </div>
              <input
                required
                placeholder="Tuman"
                value={addrDistrict}
                onChange={(e) => setAddrDistrict(e.target.value)}
                className="w-full h-10 rounded-xl border border-stone-200 bg-white px-3 text-xs"
              />
              <input
                required
                placeholder="Ko'cha va uy raqami"
                value={addrStreet}
                onChange={(e) => setAddrStreet(e.target.value)}
                className="w-full h-10 rounded-xl border border-stone-200 bg-white px-3 text-xs"
              />
              <button
                type="submit"
                className="rounded-xl bg-zinc-900 px-4 py-2 text-xs font-bold text-white cursor-pointer"
              >
                Manzilni saqlash
              </button>
            </form>
          )}

          <div className="space-y-2.5">
            {addresses.map((a) => (
              <div
                key={a.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-stone-200 p-3.5"
              >
                <div className="text-sm">
                  <p className="font-bold text-zinc-900">{a.label}</p>
                  <p className="text-xs text-zinc-600 mt-0.5">
                    {a.city}, {a.district}, {a.street}
                    {a.apartment ? `, ${a.apartment}-xonadon` : ""}
                  </p>
                </div>
                <button
                  onClick={() => deleteAddress(a.id)}
                  className="rounded-lg p-1.5 text-zinc-400 hover:text-rose-600 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
