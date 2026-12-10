"use client";

import React, { useState } from "react";
import { Plus, Trash2, FileSpreadsheet, AlertTriangle } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import {
  ORDER_STATUS_META,
  ROLE_LABELS,
  formatDateUz,
  formatUZS,
} from "@/lib/format";
import { exportOrdersToExcel } from "@/lib/exports";
import type { Employee, Order, OrderStatus } from "@/types/database";

export function AdminOrdersTab() {
  const { orders, updateOrderStatus } = useStore();
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered =
    statusFilter === "all"
      ? orders
      : orders.filter((o) => o.status === statusFilter);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {["all", "pending", "confirmed", "preparing", "delivering", "delivered", "cancelled"].map(
            (st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold cursor-pointer ${
                  statusFilter === st
                    ? "bg-zinc-950 text-white"
                    : "bg-white border border-stone-200 text-zinc-700"
                }`}
              >
                {st === "all"
                  ? `Barchasi (${orders.length})`
                  : ORDER_STATUS_META[st as OrderStatus].label}
              </button>
            )
          )}
        </div>
        <button
          onClick={() => exportOrdersToExcel(orders)}
          className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 text-xs font-bold text-zinc-800 hover:bg-stone-50 cursor-pointer"
        >
          <FileSpreadsheet className="h-4 w-4 text-emerald-600" /> Excel eksport
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-stone-50 text-xs uppercase text-zinc-500 border-b border-stone-200">
            <tr>
              <th className="px-4 py-3">Buyurtma</th>
              <th className="px-4 py-3">Mijoz</th>
              <th className="px-4 py-3">Mahsulotlar</th>
              <th className="px-4 py-3">Summa</th>
              <th className="px-4 py-3">Holat</th>
              <th className="px-4 py-3">To&apos;lov</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {filtered.map((o) => (
              <tr key={o.id} className="hover:bg-stone-50/70">
                <td className="px-4 py-3 whitespace-nowrap">
                  <p className="font-mono font-bold text-zinc-900">
                    {o.order_number}
                  </p>
                  <p className="text-[11px] text-zinc-400">
                    {formatDateUz(o.created_at)}
                  </p>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <p className="font-semibold text-zinc-900">{o.customer_name}</p>
                  <p className="text-xs text-zinc-500">{o.customer_phone}</p>
                </td>
                <td className="px-4 py-3 text-xs text-zinc-600 max-w-[220px]">
                  {o.items.map((i) => `${i.product_name} (×${i.quantity})`).join(", ")}
                </td>
                <td className="px-4 py-3 font-bold text-zinc-900 whitespace-nowrap">
                  {formatUZS(o.total_amount)}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <select
                    value={o.status}
                    onChange={(e) =>
                      updateOrderStatus(o.id, e.target.value as OrderStatus)
                    }
                    className="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-bold cursor-pointer"
                  >
                    {(Object.keys(ORDER_STATUS_META) as OrderStatus[]).map((s) => (
                      <option key={s} value={s}>
                        {ORDER_STATUS_META[s].label}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <select
                    value={o.payment_status}
                    onChange={(e) =>
                      updateOrderStatus(
                        o.id,
                        o.status,
                        e.target.value as Order["payment_status"]
                      )
                    }
                    className="rounded-lg border border-stone-200 bg-white px-2 py-1.5 text-xs font-semibold cursor-pointer"
                  >
                    <option value="unpaid">To&apos;lanmagan</option>
                    <option value="partial">Qisman</option>
                    <option value="paid">To&apos;langan</option>
                    <option value="refunded">Qaytarilgan</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AdminCategoriesTab() {
  const { categories, products, saveCategory, deleteCategory } = useStore();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("/images/products/home-decor.jpg");

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    await saveCategory({ name: name.trim(), description, image_url: imageUrl });
    setName("");
    setDescription("");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <form
        onSubmit={handleAdd}
        className="lg:col-span-4 rounded-2xl border border-stone-200 bg-white p-5 space-y-3.5 h-fit"
      >
        <h3 className="font-display font-bold text-zinc-950">
          Yangi kategoriya qo&apos;shish
        </h3>
        <input
          required
          placeholder="Kategoriya nomi"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
        />
        <textarea
          rows={2}
          placeholder="Qisqa tavsif"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full rounded-xl border border-stone-200 p-3 text-sm"
        />
        <input
          placeholder="Rasm manzili (/images/products/...)"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          className="w-full h-10 rounded-xl border border-stone-200 px-3 text-xs"
        />
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-zinc-950 py-2.5 text-xs font-bold text-white cursor-pointer"
        >
          <Plus className="h-4 w-4" /> Yaratish
        </button>
      </form>

      <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {categories.map((cat) => {
          const count = products.filter((p) => p.category_id === cat.id).length;
          return (
            <div
              key={cat.id}
              className="rounded-2xl border border-stone-200 bg-white p-4 flex items-center gap-3.5"
            >
              <img
                src={cat.image_url}
                alt={cat.name}
                className="h-14 w-14 rounded-xl object-cover bg-stone-100 shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm text-zinc-950 truncate">
                  {cat.name}
                </p>
                <p className="text-xs text-zinc-500">{count} ta mahsulot</p>
              </div>
              <button
                onClick={() => deleteCategory(cat.id)}
                className="rounded-lg p-2 text-zinc-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                title="O'chirish"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function AdminInventoryTab() {
  const { products, updateStock } = useStore();

  return (
    <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-stone-50 text-xs uppercase text-zinc-500 border-b border-stone-200">
          <tr>
            <th className="px-4 py-3">Mahsulot</th>
            <th className="px-4 py-3">SKU</th>
            <th className="px-4 py-3">Joriy qoldiq</th>
            <th className="px-4 py-3">Tezkor boshqaruv</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {products.map((p) => (
            <tr key={p.id}>
              <td className="px-4 py-3 font-semibold text-zinc-900">{p.name}</td>
              <td className="px-4 py-3 font-mono text-xs text-zinc-500">{p.sku}</td>
              <td className="px-4 py-3">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    p.stock <= 5
                      ? "bg-amber-100 text-amber-800"
                      : "bg-emerald-50 text-emerald-700"
                  }`}
                >
                  {p.stock <= 5 && <AlertTriangle className="h-3.5 w-3.5" />}
                  {p.stock} dona
                </span>
              </td>
              <td className="px-4 py-3">
                <div className="inline-flex items-center gap-2">
                  <button
                    onClick={() => updateStock(p.id, Math.max(0, p.stock - 1))}
                    className="h-8 w-8 rounded-lg border border-stone-200 font-bold hover:bg-stone-100 cursor-pointer"
                  >
                    -
                  </button>
                  <button
                    onClick={() => updateStock(p.id, p.stock + 5)}
                    className="h-8 rounded-lg border border-stone-200 px-2.5 text-xs font-bold hover:bg-stone-100 cursor-pointer"
                  >
                    +5 kirim
                  </button>
                  <button
                    onClick={() => updateStock(p.id, p.stock + 10)}
                    className="h-8 rounded-lg bg-zinc-950 px-2.5 text-xs font-bold text-white cursor-pointer"
                  >
                    +10 kirim
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AdminCustomersTab() {
  const { customers } = useStore();

  return (
    <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-stone-50 text-xs uppercase text-zinc-500 border-b border-stone-200">
          <tr>
            <th className="px-4 py-3">Mijoz</th>
            <th className="px-4 py-3">Telefon</th>
            <th className="px-4 py-3">Segment</th>
            <th className="px-4 py-3">Buyurtmalar</th>
            <th className="px-4 py-3">Jami xarid</th>
            <th className="px-4 py-3">Bonus ball</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {customers.map((c) => (
            <tr key={c.id}>
              <td className="px-4 py-3 font-semibold text-zinc-900">
                {c.full_name}
                {c.email && (
                  <span className="block text-xs text-zinc-400 font-normal">
                    {c.email}
                  </span>
                )}
              </td>
              <td className="px-4 py-3 text-xs text-zinc-600">{c.phone}</td>
              <td className="px-4 py-3">
                <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-bold uppercase text-zinc-700">
                  {c.segment}
                </span>
              </td>
              <td className="px-4 py-3 font-semibold">{c.orders_count} ta</td>
              <td className="px-4 py-3 font-bold text-zinc-900">
                {formatUZS(c.total_spent)}
              </td>
              <td className="px-4 py-3 text-emerald-700 font-bold">
                {c.loyalty_points.toLocaleString("ru-RU")}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AdminEmployeesTab() {
  const { employees, branches, saveEmployee, deleteEmployee } = useStore();
  const [form, setForm] = useState({
    full_name: "",
    phone: "+998 ",
    email: "",
    role: "manager" as Employee["role"],
    position: "Sotuv menejeri",
    salary: "8500000",
    branch_id: branches[0]?.id || "",
  });

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveEmployee({
      ...form,
      salary: Number(form.salary) || 0,
    });
    setForm({
      full_name: "",
      phone: "+998 ",
      email: "",
      role: "manager",
      position: "Sotuv menejeri",
      salary: "8500000",
      branch_id: branches[0]?.id || "",
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <form
        onSubmit={handleAdd}
        className="lg:col-span-4 rounded-2xl border border-stone-200 bg-white p-5 space-y-3 h-fit"
      >
        <h3 className="font-display font-bold text-zinc-950">
          Yangi xodim qo&apos;shish
        </h3>
        <input
          required
          placeholder="F.I.Sh"
          value={form.full_name}
          onChange={(e) => setForm({ ...form, full_name: e.target.value })}
          className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
        />
        <input
          required
          placeholder="Telefon"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
        />
        <input
          required
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
        />
        <select
          value={form.role}
          onChange={(e) =>
            setForm({ ...form, role: e.target.value as Employee["role"] })
          }
          className="w-full h-10 rounded-xl border border-stone-200 bg-white px-3 text-sm"
        >
          <option value="super_admin">Super Admin</option>
          <option value="admin">Administrator</option>
          <option value="manager">Menejer</option>
          <option value="warehouse">Omborchi</option>
          <option value="courier">Kuryer</option>
          <option value="support">Qo&apos;llab-quvvatlash</option>
        </select>
        <input
          required
          placeholder="Lavozim"
          value={form.position}
          onChange={(e) => setForm({ ...form, position: e.target.value })}
          className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
        />
        <input
          type="number"
          placeholder="Oylik maosh (UZS)"
          value={form.salary}
          onChange={(e) => setForm({ ...form, salary: e.target.value })}
          className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
        />
        <button
          type="submit"
          className="w-full rounded-xl bg-zinc-950 py-2.5 text-xs font-bold text-white cursor-pointer"
        >
          Xodimni qo&apos;shish
        </button>
      </form>

      <div className="lg:col-span-8 overflow-x-auto rounded-2xl border border-stone-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-stone-50 text-xs uppercase text-zinc-500 border-b border-stone-200">
            <tr>
              <th className="px-4 py-3">Xodim</th>
              <th className="px-4 py-3">Rol</th>
              <th className="px-4 py-3">Lavozim</th>
              <th className="px-4 py-3">Maosh</th>
              <th className="px-4 py-3 text-right">Amal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {employees.map((e) => (
              <tr key={e.id}>
                <td className="px-4 py-3">
                  <p className="font-semibold text-zinc-900">{e.full_name}</p>
                  <p className="text-xs text-zinc-400">
                    {e.phone} • {e.email}
                  </p>
                </td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-bold text-zinc-800">
                    {ROLE_LABELS[e.role] || e.role}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-zinc-600">{e.position}</td>
                <td className="px-4 py-3 font-bold text-zinc-900 whitespace-nowrap">
                  {formatUZS(e.salary)}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => deleteEmployee(e.id)}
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
  );
}
