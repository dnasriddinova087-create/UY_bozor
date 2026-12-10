"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ShieldCheck, Truck } from "lucide-react";
import { UybozorLogo } from "./Logo";
import { useStore } from "@/context/StoreContext";

export function Footer() {
  const { categories } = useStore();

  return (
    <footer className="bg-zinc-950 text-zinc-300 border-t border-zinc-800 mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <UybozorLogo dark />
            <p className="text-sm text-zinc-400 leading-relaxed">
              UYBOZOR — O&apos;zbekistondagi premium maishiy texnika, oshxona
              jihozlari, chinni idish-tovoqlar va uy dekorlari rasmiy
              internet-do&apos;koni.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {["Payme", "Click", "Uzum", "Humo", "Uzcard"].map((p) => (
                <span
                  key={p}
                  className="rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-[11px] font-semibold text-zinc-300"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-4">
              Kategoriyalar
            </h3>
            <ul className="space-y-2.5 text-sm">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/catalog?category=${cat.slug}`}
                    className="text-zinc-400 hover:text-white transition"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info Pages */}
          <div>
            <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-4">
              Xaridorlarga
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="text-zinc-400 hover:text-white transition">
                  Biz haqimizda
                </Link>
              </li>
              <li>
                <Link href="/delivery" className="text-zinc-400 hover:text-white transition">
                  Yetkazib berish shartlari
                </Link>
              </li>
              <li>
                <Link href="/warranty" className="text-zinc-400 hover:text-white transition">
                  Kafolat va qaytarish
                </Link>
              </li>
              <li>
                <Link href="/stores" className="text-zinc-400 hover:text-white transition">
                  Do&apos;konlar xaritasi
                </Link>
              </li>
              <li>
                <Link href="/orders" className="text-zinc-400 hover:text-white transition">
                  Buyurtmalar tarixi
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-zinc-400 hover:text-white transition">
                  Aloqa va yordam
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-4">
              Bog&apos;lanish
            </h3>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <a href="tel:+998712007001" className="text-white font-semibold block">
                    +998 71 200 70 01
                  </a>
                  <span className="text-xs text-zinc-500">Yagona qo&apos;ng&apos;iroq markazi</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-amber-400 mt-0.5 shrink-0" />
                <span>Toshkent shahri, Chilonzor tumani, Bunyodkor shoh ko&apos;chasi 15A</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-amber-400 shrink-0" />
                <span>info@uybozor.uz</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-amber-400 shrink-0" />
                <span>Har kuni 09:00 – 22:00 (Asia/Tashkent)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} UYBOZOR. Barcha huquqlar himoyalangan.</p>
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-500" /> Rasmiy servis kafolati
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Truck className="h-4 w-4 text-sky-400" /> O&apos;zbekiston bo&apos;ylab yetkazish
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
