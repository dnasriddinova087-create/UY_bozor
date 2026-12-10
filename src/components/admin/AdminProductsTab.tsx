"use client";

import React, { useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Upload,
  FileSpreadsheet,
  Search,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatUZS } from "@/lib/format";
import { exportProductsToExcel } from "@/lib/exports";
import type { Product } from "@/types/database";

export function AdminProductsTab() {
  const {
    products,
    categories,
    brands,
    saveProduct,
    deleteProduct,
    uploadImage,
  } = useStore();

  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [uploading, setUploading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    sku: "",
    category_id: categories[0]?.id || "",
    brand_id: brands[0]?.id || "",
    price: "",
    compare_at_price: "",
    cost_price: "",
    stock: "10",
    warranty_months: "12",
    short_description: "",
    description: "",
    image_url: "/images/products/refrigerator.jpg",
    is_featured: false,
    is_seasonal: false,
    is_active: true,
  });

  const openNew = () => {
    setEditing(null);
    setForm({
      name: "",
      sku: `UB-${Math.floor(1000 + Math.random() * 9000)}`,
      category_id: categories[0]?.id || "",
      brand_id: brands[0]?.id || "",
      price: "",
      compare_at_price: "",
      cost_price: "",
      stock: "15",
      warranty_months: "24",
      short_description: "",
      description: "",
      image_url: "/images/products/refrigerator.jpg",
      is_featured: true,
      is_seasonal: false,
      is_active: true,
    });
    setModalOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditing(p);
    setForm({
      name: p.name,
      sku: p.sku,
      category_id: p.category_id,
      brand_id: p.brand_id || brands[0]?.id || "",
      price: String(p.price),
      compare_at_price: p.compare_at_price ? String(p.compare_at_price) : "",
      cost_price: String(p.cost_price),
      stock: String(p.stock),
      warranty_months: String(p.warranty_months),
      short_description: p.short_description,
      description: p.description,
      image_url: p.image_url,
      is_featured: p.is_featured,
      is_seasonal: p.is_seasonal,
      is_active: p.is_active,
    });
    setModalOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImage(file);
      setForm((prev) => ({ ...prev, image_url: url }));
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveProduct({
      id: editing?.id,
      name: form.name.trim(),
      sku: form.sku.trim(),
      category_id: form.category_id,
      brand_id: form.brand_id,
      price: Number(form.price) || 0,
      compare_at_price: form.compare_at_price
        ? Number(form.compare_at_price)
        : null,
      cost_price: Number(form.cost_price) || 0,
      stock: Number(form.stock) || 0,
      warranty_months: Number(form.warranty_months) || 12,
      short_description: form.short_description,
      description: form.description || form.short_description,
      image_url: form.image_url,
      is_featured: form.is_featured,
      is_seasonal: form.is_seasonal,
      is_active: form.is_active,
    });
    setModalOpen(false);
  };

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase()) ||
      (p.category_name ?? "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Mahsulot nomi, SKU yoki kategoriya..."
            className="w-full h-10 rounded-xl border border-stone-200 bg-white pl-9 pr-3 text-sm focus:border-zinc-900 focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => exportProductsToExcel(products)}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 text-xs font-bold text-zinc-800 hover:bg-stone-50 cursor-pointer"
          >
            <FileSpreadsheet className="h-4 w-4 text-emerald-600" /> Excel
          </button>
          <button
            onClick={openNew}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-zinc-950 px-4 text-xs font-bold text-white hover:bg-zinc-800 cursor-pointer"
          >
            <Plus className="h-4 w-4" /> Mahsulot qo&apos;shish
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-stone-50 text-xs uppercase text-zinc-500 border-b border-stone-200">
            <tr>
              <th className="px-4 py-3">Mahsulot</th>
              <th className="px-4 py-3">Kategoriya</th>
              <th className="px-4 py-3">Narx (UZS)</th>
              <th className="px-4 py-3">Qoldiq</th>
              <th className="px-4 py-3">Holat</th>
              <th className="px-4 py-3 text-right">Amallar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {filtered.map((p) => (
              <tr key={p.id} className="hover:bg-stone-50/70">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3 min-w-[220px]">
                    <img
                      src={p.image_url}
                      alt={p.name}
                      className="h-11 w-11 rounded-lg object-cover bg-stone-100 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-semibold text-zinc-900 truncate max-w-[240px]">
                        {p.name}
                      </p>
                      <p className="text-xs text-zinc-400">
                        {p.sku} • {p.brand_name}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs text-zinc-600 whitespace-nowrap">
                  {p.category_name}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <p className="font-bold text-zinc-900">{formatUZS(p.price)}</p>
                  {p.compare_at_price && (
                    <p className="text-[11px] text-zinc-400 line-through">
                      {formatUZS(p.compare_at_price)}
                    </p>
                  )}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      p.stock <= 5
                        ? "bg-amber-100 text-amber-800"
                        : "bg-emerald-50 text-emerald-700"
                    }`}
                  >
                    {p.stock} dona
                  </span>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      p.is_active
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-zinc-100 text-zinc-500"
                    }`}
                  >
                    {p.is_active ? "Faol" : "Nofaol"}
                  </span>
                </td>
                <td className="px-4 py-3 text-right whitespace-nowrap">
                  <div className="inline-flex items-center gap-1">
                    <button
                      onClick={() => openEdit(p)}
                      className="rounded-lg p-2 text-zinc-500 hover:bg-stone-100 hover:text-zinc-900 cursor-pointer"
                      title="Tahrirlash"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => deleteProduct(p.id)}
                      className="rounded-lg p-2 text-zinc-500 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                      title="O'chirish"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-stone-200 mb-5">
              <h2 className="font-display text-lg font-extrabold text-zinc-950">
                {editing ? "Mahsulotni tahrirlash" : "Yangi mahsulot qo'shish"}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 hover:bg-stone-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-zinc-600 mb-1">
                    Mahsulot nomi *
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-600 mb-1">
                    Artikul (SKU) *
                  </label>
                  <input
                    required
                    value={form.sku}
                    onChange={(e) => setForm({ ...form, sku: e.target.value })}
                    className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-600 mb-1">
                    Kategoriya
                  </label>
                  <select
                    value={form.category_id}
                    onChange={(e) =>
                      setForm({ ...form, category_id: e.target.value })
                    }
                    className="w-full h-10 rounded-xl border border-stone-200 bg-white px-3 text-sm"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-600 mb-1">
                    Brend
                  </label>
                  <select
                    value={form.brand_id}
                    onChange={(e) =>
                      setForm({ ...form, brand_id: e.target.value })
                    }
                    className="w-full h-10 rounded-xl border border-stone-200 bg-white px-3 text-sm"
                  >
                    {brands.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-600 mb-1">
                    Sotuv narxi (UZS) *
                  </label>
                  <input
                    type="number"
                    required
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-600 mb-1">
                    Eski narx / chegirmadan oldin (UZS)
                  </label>
                  <input
                    type="number"
                    value={form.compare_at_price}
                    onChange={(e) =>
                      setForm({ ...form, compare_at_price: e.target.value })
                    }
                    className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-600 mb-1">
                    Tannarx (UZS)
                  </label>
                  <input
                    type="number"
                    value={form.cost_price}
                    onChange={(e) =>
                      setForm({ ...form, cost_price: e.target.value })
                    }
                    className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-600 mb-1">
                    Ombor qoldig&apos;i
                  </label>
                  <input
                    type="number"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-600 mb-1">
                    Kafolat (oy)
                  </label>
                  <input
                    type="number"
                    value={form.warranty_months}
                    onChange={(e) =>
                      setForm({ ...form, warranty_months: e.target.value })
                    }
                    className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
                  />
                </div>

                {/* Image upload */}
                <div className="sm:col-span-2 space-y-2">
                  <label className="block text-xs font-semibold text-zinc-600">
                    Mahsulot rasmi (yuklash yoki URL)
                  </label>
                  <div className="flex flex-wrap items-center gap-3">
                    <img
                      src={form.image_url}
                      alt="Preview"
                      className="h-14 w-14 rounded-xl object-cover border border-stone-200"
                    />
                    <label className="inline-flex h-10 items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-xs font-bold text-zinc-800 hover:bg-stone-100 cursor-pointer">
                      <Upload className="h-4 w-4" />
                      {uploading ? "Yuklanmoqda..." : "Rasm yuklash"}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </label>
                    <input
                      value={form.image_url}
                      onChange={(e) =>
                        setForm({ ...form, image_url: e.target.value })
                      }
                      placeholder="/images/products/..."
                      className="flex-1 min-w-[200px] h-10 rounded-xl border border-stone-200 px-3 text-xs"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-zinc-600 mb-1">
                    Qisqa tavsif
                  </label>
                  <input
                    value={form.short_description}
                    onChange={(e) =>
                      setForm({ ...form, short_description: e.target.value })
                    }
                    className="w-full h-10 rounded-xl border border-stone-200 px-3 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-zinc-600 mb-1">
                    Batafsil tavsif
                  </label>
                  <textarea
                    rows={3}
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    className="w-full rounded-xl border border-stone-200 p-3 text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-5 pt-1 text-xs font-semibold text-zinc-700">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.is_featured}
                    onChange={(e) =>
                      setForm({ ...form, is_featured: e.target.checked })
                    }
                  />
                  Tavsiya etilgan (Hit)
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.is_seasonal}
                    onChange={(e) =>
                      setForm({ ...form, is_seasonal: e.target.checked })
                    }
                  />
                  Mavsumiy aksiya
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.is_active}
                    onChange={(e) =>
                      setForm({ ...form, is_active: e.target.checked })
                    }
                  />
                  Sotuvda faol
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-stone-200 px-4 py-2.5 text-xs font-bold text-zinc-700 cursor-pointer"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-zinc-950 px-5 py-2.5 text-xs font-bold text-white cursor-pointer"
                >
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
