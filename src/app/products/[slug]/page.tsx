"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  Heart,
  ShoppingBag,
  ShieldCheck,
  Truck,
  CheckCircle2,
  Star,
  Minus,
  Plus,
  ChevronRight,
  Store,
  CreditCard,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import {
  formatDateUz,
  formatUZS,
  getDiscountPercent,
  getMonthlyInstallment,
} from "@/lib/format";
import { ProductCard } from "@/components/ProductCard";

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const {
    products,
    reviews,
    branches,
    favorites,
    user,
    addToCart,
    toggleFavorite,
    addReview,
  } = useStore();

  const product = useMemo(
    () =>
      products.find((p) => p.slug === params.slug || p.id === params.slug),
    [products, params.slug]
  );

  const [qty, setQty] = useState(1);
  const [installmentMonths, setInstallmentMonths] = useState(12);
  const [reviewAuthor, setReviewAuthor] = useState(user?.full_name || "");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewComment, setReviewComment] = useState("");

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-zinc-900">
          Mahsulot topilmadi
        </h1>
        <p className="text-sm text-zinc-500 mt-2 mb-6">
          Ushbu mahsulot o&apos;chirilgan yoki manzil noto&apos;g&apos;ri.
        </p>
        <Link
          href="/catalog"
          className="inline-flex rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white"
        >
          Katalogga qaytish
        </Link>
      </div>
    );
  }

  const isFav = favorites.includes(product.id);
  const discount = getDiscountPercent(product.price, product.compare_at_price);
  const productReviews = reviews.filter((r) => r.product_id === product.id);
  const relatedProducts = products
    .filter(
      (p) =>
        p.id !== product.id &&
        p.is_active &&
        p.category_id === product.category_id
    )
    .slice(0, 4);

  const handleBuyNow = () => {
    addToCart(product, qty);
    router.push("/checkout");
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    await addReview({
      product_id: product.id,
      profile_id: user?.id ?? null,
      author_name: reviewAuthor.trim() || user?.full_name || "Xaridor",
      rating: reviewRating,
      title: reviewTitle.trim() || "A'lo mahsulot",
      comment: reviewComment.trim(),
      is_verified_purchase: Boolean(user),
    });
    setReviewTitle("");
    setReviewComment("");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-14">
      {/* Breadcrumb */}
      <nav className="flex items-center flex-wrap gap-1.5 text-xs text-zinc-500">
        <Link href="/" className="hover:text-zinc-900">
          Bosh sahifa
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/catalog" className="hover:text-zinc-900">
          Katalog
        </Link>
        {product.category_name && (
          <>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              href={`/catalog?category=${product.category_slug}`}
              className="hover:text-zinc-900"
            >
              {product.category_name}
            </Link>
          </>
        )}
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-zinc-900 font-medium truncate max-w-xs">
          {product.name}
        </span>
      </nav>

      {/* Main Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Image Frame */}
        <div className="lg:col-span-6">
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-stone-200 bg-[#F4F3F0]">
            <img
              src={product.image_url}
              alt={product.name}
              className="h-full w-full object-cover"
            />
            {discount > 0 && (
              <span className="absolute top-5 left-5 rounded-xl bg-rose-600 px-3 py-1 text-xs font-bold text-white shadow">
                -{discount}% chegirma
              </span>
            )}
          </div>
        </div>

        {/* Details Column */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 mb-2">
              <span className="font-bold uppercase tracking-wider text-zinc-800">
                {product.brand_name}
              </span>
              <span>•</span>
              <span>Artikul: {product.sku}</span>
              <span>•</span>
              <span className="inline-flex items-center gap-1 font-semibold text-zinc-800">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {product.rating_avg.toFixed(1)} ({productReviews.length + product.review_count} ta sharh)
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-zinc-950 leading-tight">
              {product.name}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed">
              {product.short_description}
            </p>
          </div>

          {/* Price Card */}
          <div className="rounded-2xl border border-stone-200 bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                {product.compare_at_price &&
                  product.compare_at_price > product.price && (
                    <p className="text-sm text-zinc-400 line-through">
                      {formatUZS(product.compare_at_price)}
                    </p>
                  )}
                <p className="font-display text-3xl font-extrabold text-zinc-950">
                  {formatUZS(product.price)}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                  product.stock > 0
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {product.stock > 0
                  ? `Omborda bor (${product.stock} dona)`
                  : "Hozircha tugagan"}
              </span>
            </div>

            {/* Installment calculator */}
            <div className="rounded-xl bg-stone-50 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-semibold text-zinc-700">
                <span className="inline-flex items-center gap-1.5">
                  <CreditCard className="h-4 w-4" /> Muddatli to&apos;lov (0%)
                </span>
                <div className="flex gap-1">
                  {[3, 6, 12].map((m) => (
                    <button
                      key={m}
                      onClick={() => setInstallmentMonths(m)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer ${
                        installmentMonths === m
                          ? "bg-zinc-900 text-white"
                          : "bg-white border border-stone-200 text-zinc-600"
                      }`}
                    >
                      {m} oy
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-sm font-bold text-zinc-900">
                Oyiga{" "}
                <span style={{ color: "var(--season-primary)" }}>
                  {formatUZS(getMonthlyInstallment(product.price, installmentMonths))}
                </span>{" "}
                × {installmentMonths} oy
              </p>
            </div>

            {/* Quantity & Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="inline-flex items-center rounded-xl border border-stone-200 bg-stone-50 h-12">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-3.5 h-full text-zinc-700 hover:bg-stone-100 rounded-l-xl cursor-pointer"
                  aria-label="Kamaytirish"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center text-sm font-bold">{qty}</span>
                <button
                  onClick={() =>
                    setQty((q) => Math.min(product.stock || 99, q + 1))
                  }
                  className="px-3.5 h-full text-zinc-700 hover:bg-stone-100 rounded-r-xl cursor-pointer"
                  aria-label="Oshirish"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                onClick={() => addToCart(product, qty)}
                disabled={product.stock <= 0}
                className="flex-1 h-12 inline-flex items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold text-white shadow-sm hover:opacity-95 transition cursor-pointer disabled:opacity-50"
                style={{ backgroundColor: "var(--season-primary)" }}
              >
                <ShoppingBag className="h-4 w-4" /> Savatchaga qo&apos;shish
              </button>

              <button
                onClick={() => toggleFavorite(product.id)}
                className={`h-12 w-12 inline-flex items-center justify-center rounded-xl border transition cursor-pointer ${
                  isFav
                    ? "border-rose-200 bg-rose-50 text-rose-600"
                    : "border-stone-200 bg-white text-zinc-600 hover:bg-stone-50"
                }`}
                aria-label="Sevimlilar"
              >
                <Heart className={`h-5 w-5 ${isFav ? "fill-current" : ""}`} />
              </button>
            </div>

            <button
              onClick={handleBuyNow}
              disabled={product.stock <= 0}
              className="w-full h-11 rounded-xl border border-zinc-900 bg-white text-sm font-bold text-zinc-900 hover:bg-zinc-900 hover:text-white transition cursor-pointer disabled:opacity-50"
            >
              Hoziroq xarid qilish
            </button>
          </div>

          {/* Delivery & Warranty Info */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl border border-stone-200 bg-white p-3.5 flex items-start gap-2.5">
              <Truck className="h-4 w-4 text-sky-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-zinc-900">Tezkor yetkazish</p>
                <p className="text-zinc-500 mt-0.5">2 mln+ bepul</p>
              </div>
            </div>
            <div className="rounded-xl border border-stone-200 bg-white p-3.5 flex items-start gap-2.5">
              <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-zinc-900">
                  {product.warranty_months} oy kafolat
                </p>
                <p className="text-zinc-500 mt-0.5">Rasmiy servis</p>
              </div>
            </div>
            <div className="rounded-xl border border-stone-200 bg-white p-3.5 flex items-start gap-2.5">
              <Store className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-zinc-900">
                  {branches.length} filialda
                </p>
                <p className="text-zinc-500 mt-0.5">Olib ketish bepul</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Description & Technical Specs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-xl font-extrabold text-zinc-950">
            Mahsulot haqida batafsil
          </h2>
          <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
            {product.description}
          </p>
        </div>

        <div className="lg:col-span-5 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
          <h2 className="font-display text-xl font-extrabold text-zinc-950 mb-4">
            Texnik xususiyatlar
          </h2>
          <dl className="divide-y divide-stone-100 text-sm">
            {Object.entries(product.specs || {}).map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-2.5">
                <dt className="text-zinc-500">{k}</dt>
                <dd className="font-semibold text-zinc-900 text-right">{v}</dd>
              </div>
            ))}
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-zinc-500">Kafolat muddati</dt>
              <dd className="font-semibold text-zinc-900">
                {product.warranty_months} oy
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Customer Reviews */}
      <section className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-extrabold text-zinc-950 mb-6">
          Xaridorlar sharhlari ({productReviews.length})
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4">
            {productReviews.length === 0 ? (
              <p className="text-sm text-zinc-500">
                Hali sharhlar yo&apos;q. Birinchi bo&apos;lib fikr bildiring!
              </p>
            ) : (
              productReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-2xl border border-stone-100 bg-stone-50/70 p-4 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm text-zinc-900">
                      {rev.author_name}
                    </span>
                    <span className="text-xs text-zinc-400">
                      {formatDateUz(rev.created_at)}
                    </span>
                  </div>
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  {rev.title && (
                    <p className="text-sm font-semibold text-zinc-900">
                      {rev.title}
                    </p>
                  )}
                  <p className="text-sm text-zinc-600">{rev.comment}</p>
                </div>
              ))
            )}
          </div>

          <form
            onSubmit={handleReviewSubmit}
            className="lg:col-span-5 rounded-2xl border border-stone-200 bg-stone-50/50 p-5 space-y-3.5"
          >
            <h3 className="font-display text-base font-bold text-zinc-900">
              Sharh qoldirish
            </h3>
            <input
              type="text"
              required
              placeholder="Ismingiz"
              value={reviewAuthor}
              onChange={(e) => setReviewAuthor(e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm focus:border-zinc-900 focus:outline-none"
            />
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-zinc-600">Baho:</span>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  type="button"
                  key={n}
                  onClick={() => setReviewRating(n)}
                  className="cursor-pointer"
                >
                  <Star
                    className={`h-5 w-5 ${
                      n <= reviewRating
                        ? "fill-amber-400 text-amber-400"
                        : "text-stone-300"
                    }`}
                  />
                </button>
              ))}
            </div>
            <input
              type="text"
              placeholder="Sarlavha (ixtiyoriy)"
              value={reviewTitle}
              onChange={(e) => setReviewTitle(e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm focus:border-zinc-900 focus:outline-none"
            />
            <textarea
              required
              rows={3}
              placeholder="Mahsulot haqidagi taassurotingiz..."
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm focus:border-zinc-900 focus:outline-none"
            />
            <button
              type="submit"
              className="w-full rounded-xl py-2.5 text-sm font-bold text-white cursor-pointer"
              style={{ backgroundColor: "var(--season-primary)" }}
            >
              Sharhni yuborish
            </button>
          </form>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section>
          <h2 className="font-display text-2xl font-extrabold text-zinc-950 mb-6">
            O&apos;xshash mahsulotlar
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
