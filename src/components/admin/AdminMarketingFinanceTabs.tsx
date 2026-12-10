"use client";

import React, { useState } from "react";
import {
  Plus,
  Trash2,
  FileSpreadsheet,
  FileText,
  Sparkles,
  CalendarClock,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { EXPENSE_CATEGORY_LABELS, formatUZS } from "@/lib/format";
import { exportFinanceToExcel, exportFinanceToPDF } from "@/lib/exports";
import { SEASON_VISUALS } from "@/lib/seasons";
import type { Banner, Expense, SeasonKey, SeasonalSetting } from "@/types/database";

export function AdminSeasonsTab() {
  const {
    seasonalSettings,
    activeSeason,
    isAutoSeason,
    setSeasonMode,
    updateSeasonalSetting,
  } = useStore();

  const [editingSeason, setEditingSeason] = useState<SeasonKey>(activeSeason);
  const currentSetting =
    seasonalSettings.find((s) => s.season === editingSeason) ??
    seasonalSettings[0];

  const [draft, setDraft] = useState<SeasonalSetting>(currentSetting);

  const selectSeasonToEdit = (sk: SeasonKey) => {
    setEditingSeason(sk);
    const found = seasonalSettings.find((s) => s.season === sk);
    if (found) setDraft(found);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateSeasonalSetting(draft);
  };

  return (
    <div className="space-y-6">
      {/* Mode switch */}
      <div className="rounded-2xl border border-stone-200 bg-white p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-base font-extrabold text-zinc-950 flex items-center gap-2">
            <CalendarClock className="h-5 w-5 text-sky-600" /> Fasl rejimini
            boshqarish (Asia/Tashkent)
          </h3>
          <p className="text-xs text-zinc-500 mt-1">
            Avtomatik rejimda sayt dizayni O&apos;zbekiston vaqti bo&apos;yicha
            har faslda o&apos;zi o&apos;zgaradi. Yoki qo&apos;lda istalgan faslni
            faollashtiring.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSeasonMode(true, null)}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
              isAutoSeason
                ? "bg-emerald-600 text-white"
                : "border border-stone-200 bg-white text-zinc-700"
            }`}
          >
            Avtomatik (Toshkent)
          </button>
          {(["winter", "spring", "summer", "autumn"] as SeasonKey[]).map((s) => (
            <button
              key={s}
              onClick={() => setSeasonMode(false, s)}
              className={`rounded-xl px-3 py-2 text-xs font-bold cursor-pointer ${
                !isAutoSeason && activeSeason === s
                  ? "bg-zinc-950 text-white"
                  : "border border-stone-200 bg-white text-zinc-700"
              }`}
            >
              {SEASON_VISUALS[s].particleSymbol}{" "}
              {SEASON_VISUALS[s].labelUz.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Edit each season */}
      <div className="rounded-2xl border border-stone-200 bg-white p-6 space-y-5">
        <div className="flex flex-wrap items-center gap-2 border-b border-stone-100 pb-4">
          {(["winter", "spring", "summer", "autumn"] as SeasonKey[]).map((s) => (
            <button
              key={s}
              onClick={() => selectSeasonToEdit(s)}
              className={`rounded-xl px-4 py-2 text-xs font-bold cursor-pointer ${
                editingSeason === s
                  ? "bg-zinc-950 text-white"
                  : "bg-stone-100 text-zinc-700 hover:bg-stone-200"
              }`}
            >
              {SEASON_VISUALS[s].particleSymbol} {SEASON_VISUALS[s].labelUz}
            </button>
          ))}
        </div>

        <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-600 mb-1">
              Hero sarlavha
            </label>
            <input
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-zinc-600 mb-1">
              Aksiya nishoni (Badge)
            </label>
            <input
              value={draft.promo_badge}
              onChange={(e) =>
                setDraft({ ...draft, promo_badge: e.target.value })
              }
              className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-zinc-600 mb-1">
              Hero tavsifi
            </label>
            <textarea
              rows={2}
              value={draft.subtitle}
              onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
              className="w-full rounded-xl border border-stone-200 p-3 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-zinc-600 mb-1">
              Mavsumiy promokod
            </label>
            <input
              value={draft.promo_code}
              onChange={(e) =>
                setDraft({ ...draft, promo_code: e.target.value.toUpperCase() })
              }
              className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-zinc-600 mb-1">
              Hero rasm URL
            </label>
            <input
              value={draft.hero_image_url}
              onChange={(e) =>
                setDraft({ ...draft, hero_image_url: e.target.value })
              }
              className="w-full h-10 rounded-xl border border-stone-200 px-3 text-xs"
            />
          </div>
          <div className="flex items-center gap-4">
            <label className="text-xs font-semibold text-zinc-600">
              Asosiy rang:
              <input
                type="color"
                value={draft.primary_color}
                onChange={(e) =>
                  setDraft({ ...draft, primary_color: e.target.value })
                }
                className="ml-2 h-8 w-12 rounded cursor-pointer align-middle"
              />
            </label>
            <label className="text-xs font-semibold text-zinc-600">
              Urg&apos;u rangi:
              <input
                type="color"
                value={draft.accent_color}
                onChange={(e) =>
                  setDraft({ ...draft, accent_color: e.target.value })
                }
                className="ml-2 h-8 w-12 rounded cursor-pointer align-middle"
              />
            </label>
          </div>
          <div className="flex justify-end items-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-2.5 text-xs font-bold text-white cursor-pointer"
            >
              <Sparkles className="h-4 w-4" /> Mavsum sozlamasini saqlash
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function AdminBannersTab() {
  const { banners, saveBanner, deleteBanner } = useStore();
  const [form, setForm] = useState({
    title: "",
    subtitle: "",
    badge_text: "AKSIYA",
    image_url: "/images/hero/hero-spring-summer.jpg",
    link_url: "/catalog",
    season: "all" as Banner["season"],
  });

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveBanner(form);
    setForm({
      title: "",
      subtitle: "",
      badge_text: "AKSIYA",
      image_url: "/images/hero/hero-spring-summer.jpg",
      link_url: "/catalog",
      season: "all",
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <form
        onSubmit={handleAdd}
        className="lg:col-span-4 rounded-2xl border border-stone-200 bg-white p-5 space-y-3 h-fit"
      >
        <h3 className="font-display font-bold text-zinc-950">
          Yangi banner qo&apos;shish
        </h3>
        <input
          required
          placeholder="Banner sarlavhasi"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
        />
        <input
          placeholder="Qisqa matn"
          value={form.subtitle}
          onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
          className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
        />
        <input
          placeholder="Nishon (HIT, CHEGIRMA)"
          value={form.badge_text}
          onChange={(e) => setForm({ ...form, badge_text: e.target.value })}
          className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
        />
        <input
          placeholder="Rasm URL"
          value={form.image_url}
          onChange={(e) => setForm({ ...form, image_url: e.target.value })}
          className="w-full h-10 rounded-xl border border-stone-200 px-3 text-xs"
        />
        <select
          value={form.season}
          onChange={(e) =>
            setForm({ ...form, season: e.target.value as Banner["season"] })
          }
          className="w-full h-10 rounded-xl border border-stone-200 bg-white px-3 text-sm"
        >
          <option value="all">Barcha fasllar</option>
          <option value="winter">Qish</option>
          <option value="spring">Bahor</option>
          <option value="summer">Yoz</option>
          <option value="autumn">Kuz</option>
        </select>
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-zinc-950 py-2.5 text-xs font-bold text-white cursor-pointer"
        >
          <Plus className="h-4 w-4" /> Banner yaratish
        </button>
      </form>

      <div className="lg:col-span-8 space-y-3">
        {banners.map((b) => (
          <div
            key={b.id}
            className="rounded-2xl border border-stone-200 bg-white p-4 flex items-center gap-4"
          >
            <img
              src={b.image_url}
              alt={b.title}
              className="h-16 w-24 rounded-xl object-cover shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="font-bold text-sm text-zinc-950 truncate">{b.title}</p>
              <p className="text-xs text-zinc-500 truncate">{b.subtitle}</p>
              <span className="mt-1 inline-block rounded bg-stone-100 px-2 py-0.5 text-[10px] font-bold uppercase text-zinc-600">
                {b.season} • {b.placement}
              </span>
            </div>
            <button
              onClick={() => deleteBanner(b.id)}
              className="rounded-lg p-2 text-zinc-400 hover:text-rose-600 cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminBranchesTab() {
  const { branches, saveBranch, deleteBranch } = useStore();
  const [form, setForm] = useState({
    name: "",
    code: "",
    city: "Toshkent",
    address: "",
    phone: "+998 ",
    working_hours: "09:00 - 21:00 (Har kuni)",
  });

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveBranch(form);
    setForm({
      name: "",
      code: "",
      city: "Toshkent",
      address: "",
      phone: "+998 ",
      working_hours: "09:00 - 21:00 (Har kuni)",
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <form
        onSubmit={handleAdd}
        className="lg:col-span-4 rounded-2xl border border-stone-200 bg-white p-5 space-y-3 h-fit"
      >
        <h3 className="font-display font-bold text-zinc-950">
          Yangi filial qo&apos;shish
        </h3>
        <input
          required
          placeholder="Filial nomi"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
        />
        <div className="grid grid-cols-2 gap-2">
          <input
            required
            placeholder="Kod (BUX-01)"
            value={form.code}
            onChange={(e) => setForm({ ...form, code: e.target.value })}
            className="h-10 rounded-xl border border-stone-200 px-3 text-sm"
          />
          <input
            required
            placeholder="Shahar"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            className="h-10 rounded-xl border border-stone-200 px-3 text-sm"
          />
        </div>
        <input
          required
          placeholder="Manzil"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
        />
        <input
          required
          placeholder="Telefon"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
        />
        <button
          type="submit"
          className="w-full rounded-xl bg-zinc-950 py-2.5 text-xs font-bold text-white cursor-pointer"
        >
          Filialni saqlash
        </button>
      </form>

      <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {branches.map((b) => (
          <div
            key={b.id}
            className="rounded-2xl border border-stone-200 bg-white p-4 flex items-start justify-between gap-3"
          >
            <div>
              <p className="font-bold text-sm text-zinc-950">{b.name}</p>
              <p className="text-xs text-zinc-500 mt-0.5">
                {b.city} • {b.address}
              </p>
              <p className="text-xs font-semibold text-zinc-800 mt-1">
                {b.phone}
              </p>
            </div>
            <button
              onClick={() => deleteBranch(b.id)}
              className="rounded-lg p-1.5 text-zinc-400 hover:text-rose-600 cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminFinanceTab() {
  const { orders, expenses, addExpense, deleteExpense } = useStore();
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<Expense["category"]>("marketing");
  const [notes, setNotes] = useState("");

  const totalRevenue = orders
    .filter((o) => o.status !== "cancelled" && o.status !== "refunded")
    .reduce((s, o) => s + o.total_amount, 0);
  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
  const netProfit = totalRevenue - totalExpenses;

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    await addExpense({
      title,
      amount: Number(amount) || 0,
      category,
      expense_date: new Date().toISOString().slice(0, 10),
      payment_method: "bank_transfer",
      notes,
    });
    setTitle("");
    setAmount("");
    setNotes("");
  };

  return (
    <div className="space-y-6">
      {/* Export Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-5">
        <div>
          <h3 className="font-display text-base font-extrabold text-zinc-950">
            Savdo va Moliyaviy Hisobotlar
          </h3>
          <p className="text-xs text-zinc-500">
            Barcha savdo, xarajat va sof foyda hisobotlarini Excel (.xlsx) yoki
            PDF formatida yuklab oling.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => exportFinanceToExcel(orders, expenses)}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-emerald-600 px-4 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
          >
            <FileSpreadsheet className="h-4 w-4" /> Excel (.xlsx) eksport
          </button>
          <button
            onClick={() => exportFinanceToPDF(orders, expenses)}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-rose-600 px-4 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
          >
            <FileText className="h-4 w-4" /> PDF hisobot
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <p className="text-xs text-zinc-500">Jami tushum</p>
          <p className="font-display text-2xl font-extrabold text-emerald-700 mt-1">
            {formatUZS(totalRevenue)}
          </p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <p className="text-xs text-zinc-500">Jami xarajatlar</p>
          <p className="font-display text-2xl font-extrabold text-rose-600 mt-1">
            {formatUZS(totalExpenses)}
          </p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <p className="text-xs text-zinc-500">Sof moliyaviy natija</p>
          <p className="font-display text-2xl font-extrabold text-zinc-950 mt-1">
            {formatUZS(netProfit)}
          </p>
        </div>
      </div>

      {/* Expense Management */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleAdd}
          className="lg:col-span-4 rounded-2xl border border-stone-200 bg-white p-5 space-y-3 h-fit"
        >
          <h4 className="font-display font-bold text-zinc-950">
            Xarajat qayd etish
          </h4>
          <input
            required
            placeholder="Xarajat nomi"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
          />
          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value as Expense["category"])
            }
            className="w-full h-10 rounded-xl border border-stone-200 bg-white px-3 text-sm"
          >
            {Object.entries(EXPENSE_CATEGORY_LABELS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
          <input
            required
            type="number"
            placeholder="Summa (UZS)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
          />
          <input
            placeholder="Izoh"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
          />
          <button
            type="submit"
            className="w-full rounded-xl bg-zinc-950 py-2.5 text-xs font-bold text-white cursor-pointer"
          >
            Saqlash
          </button>
        </form>

        <div className="lg:col-span-8 overflow-x-auto rounded-2xl border border-stone-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-stone-50 text-xs uppercase text-zinc-500 border-b border-stone-200">
              <tr>
                <th className="px-4 py-3">Xarajat</th>
                <th className="px-4 py-3">Kategoriya</th>
                <th className="px-4 py-3">Sana</th>
                <th className="px-4 py-3">Summa</th>
                <th className="px-4 py-3 text-right">Amal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {expenses.map((ex) => (
                <tr key={ex.id}>
                  <td className="px-4 py-3 font-semibold text-zinc-900">
                    {ex.title}
                  </td>
                  <td className="px-4 py-3 text-xs text-zinc-600">
                    {EXPENSE_CATEGORY_LABELS[ex.category] || ex.category}
                  </td>
                  <td className="px-4 py-3 text-xs text-zinc-500">
                    {ex.expense_date}
                  </td>
                  <td className="px-4 py-3 font-bold text-rose-600 whitespace-nowrap">
                    -{formatUZS(ex.amount)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => deleteExpense(ex.id)}
                      className="rounded-lg p-1.5 text-zinc-400 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
