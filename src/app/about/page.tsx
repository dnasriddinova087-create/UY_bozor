import React from "react";
import Link from "next/link";
import { ShieldCheck, Users, Award, Truck, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Biz haqimizda",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p
            className="text-xs font-bold uppercase tracking-widest"
            style={{ color: "var(--season-primary)" }}
          >
            UYBOZOR Haqida
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-zinc-950 leading-tight">
            Uyingiz uchun barcha kerakli narsalar — bir ishonchli manzilda
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
            UYBOZOR — O&apos;zbekiston oilalari uchun zamonaviy maishiy texnika,
            oshxona jihozlari, nafis idish-tovoqlar va uy dekorlarini rasmiy
            kafolat hamda premium xizmat ko&apos;rsatish bilan taqdim etuvchi
            zamonaviy chakana savdo ekotizimi.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold text-white"
              style={{ backgroundColor: "var(--season-primary)" }}
            >
              Katalogni ko&apos;rish <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/stores"
              className="inline-flex items-center gap-2 rounded-2xl border border-stone-300 bg-white px-6 py-3 text-sm font-bold text-zinc-900"
            >
              Filiallarimiz
            </Link>
          </div>
        </div>
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-stone-200 shadow-xl">
            <img
              src="/images/hero/hero-spring-summer.jpg"
              alt="UYBOZOR Showroom"
              className="w-full h-[360px] object-cover"
            />
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { num: "12 400+", label: "Mamnun mijozlar" },
          { num: "100%", label: "Original sertifikat" },
          { num: "4 ta", label: "Zamonaviy showroom" },
          { num: "36 oy", label: "Rasmiy servis kafolati" },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-3xl border border-stone-200 bg-white p-6 text-center"
          >
            <p className="font-display text-3xl sm:text-4xl font-extrabold text-zinc-950">
              {s.num}
            </p>
            <p className="text-xs sm:text-sm text-zinc-500 mt-1">{s.label}</p>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {[
          {
            icon: ShieldCheck,
            title: "Faqat rasmiy dilerlik mahsulotlari",
            desc: "Samsung, LG, Bosch, Artel, DeLonghi, Dyson va Tefal brendlarining rasmiy kafolatli texnikalari.",
          },
          {
            icon: Truck,
            title: "O'zbekistonning barcha hududlariga yetkazish",
            desc: "Toshkentda 3 soatlik ekspress xizmat, barcha 12 viloyat va Qoraqalpog'istonga 24–48 soatda.",
          },
          {
            icon: Users,
            title: "Professional maslahat va o'rnatish",
            desc: "Katta maishiy texnikani uyingizga olib kirish va texnik ulash bo'yicha malakali ustalar xizmati.",
          },
          {
            icon: Award,
            title: "To'rt faslga mos aqlli takliflar",
            desc: "Har bir faslning ehtiyojiga qarab maxsus mavsumiy to'plamlar va oilaviy chegirmalar.",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-3xl border border-stone-200 bg-white p-6 flex gap-4"
            >
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white"
                style={{ backgroundColor: "var(--season-primary)" }}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-zinc-950">
                  {item.title}
                </h2>
                <p className="text-sm text-zinc-600 mt-1 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
