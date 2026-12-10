import React from "react";
import { ShieldCheck, RefreshCw, Wrench, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Kafolat va qaytarish shartlari",
};

export default function WarrantyPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div>
        <p
          className="text-xs font-bold uppercase tracking-widest mb-1"
          style={{ color: "var(--season-primary)" }}
        >
          Ishonch kafolati
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-zinc-950">
          Kafolat va qaytarish shartlari
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 mt-2">
          O&apos;zbekiston Respublikasi &quot;Iste&apos;molchilarning huquqlarini
          himoya qilish to&apos;g&apos;risida&quot;gi Qonuniga to&apos;liq muvofiq.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          {
            icon: ShieldCheck,
            title: "12 – 36 oy rasmiy kafolat",
            desc: "Barcha maishiy texnikalar ishlab chiqaruvchining O'zbekistondagi rasmiy servis markazlari kafolatiga ega.",
          },
          {
            icon: RefreshCw,
            title: "14 kun ichida almashtirish",
            desc: "Qadoq, chek va tovar ko'rinishi saqlangan holda mahsulotni 14 kun ichida almashtirish yoki qaytarish mumkin.",
          },
          {
            icon: Wrench,
            title: "Tezkor servis yordami",
            desc: "Katta texnikalarda muammo yuzaga kelsa, servis ustasi bevosita uyingizga kelib diagnostika qiladi.",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-3xl border border-stone-200 bg-white p-6 space-y-3"
            >
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl text-white"
                style={{ backgroundColor: "var(--season-primary)" }}
              >
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="font-display text-lg font-bold text-zinc-950">
                {item.title}
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 space-y-4">
        <h2 className="font-display text-xl font-extrabold text-zinc-950">
          Qaytarish tartibi
        </h2>
        <ul className="space-y-2.5 text-sm text-zinc-700">
          {[
            "Qo'llab-quvvatlash markaziga (+998 71 200 70 01) qo'ng'iroq qiling yoki buyurtma raqamingiz bilan murojaat qiling.",
            "Mahsulot to'liq zavod qadog'ida, barcha aksessuarlari va kafolat taloni bilan bo'lishi lozim.",
            "Pul mablag'lari tekshiruvdan so'ng 3 ish kuni ichida xuddi o'sha to'lov usuli orqali qaytariladi.",
          ].map((line) => (
            <li key={line} className="flex items-start gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
