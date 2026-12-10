import React from "react";
import { Truck, Clock, Store, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Yetkazib berish shartlari",
};

export default function DeliveryPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div>
        <p
          className="text-xs font-bold uppercase tracking-widest mb-1"
          style={{ color: "var(--season-primary)" }}
        >
          Logistika xizmati
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-zinc-950">
          Yetkazib berish shartlari
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 mt-2">
          UYBOZOR O&apos;zbekistonning barcha 12 viloyati, Toshkent shahri va
          Qoraqalpog&apos;iston Respublikasi bo&apos;ylab ishonchli yetkazib beradi.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          {
            icon: Truck,
            title: "Toshkent shahri (Ekspress)",
            price: "2 000 000 so'mdan yuqori BEPUL",
            desc: "Buyurtma tasdiqlangach 3 soat ichida kuryer eshigingizgacha olib keladi. 2 mln so'mgacha — 45 000 so'm.",
          },
          {
            icon: Clock,
            title: "Viloyat markazlari",
            price: "24 – 48 soat ichida",
            desc: "Samarqand, Buxoro, Andijon, Farg'ona, Namangan va boshqa barcha viloyatlarga maxsus himoya qadoqda yetkazish.",
          },
          {
            icon: Store,
            title: "Filialdan olib ketish",
            price: "Har doim BEPUL",
            desc: "Onlayn buyurtma qiling va 1 soatdan so'ng o'zingizga yaqin UYBOZOR showroomidan navbatsiz olib keting.",
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="rounded-3xl border border-stone-200 bg-white p-6 space-y-3"
            >
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl text-white"
                style={{ backgroundColor: "var(--season-primary)" }}
              >
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="font-display text-lg font-bold text-zinc-950">
                {card.title}
              </h2>
              <p className="text-xs font-bold text-emerald-700">{card.price}</p>
              <p className="text-sm text-zinc-600 leading-relaxed">{card.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 space-y-4">
        <h2 className="font-display text-xl font-extrabold text-zinc-950">
          Muhim qoidalar
        </h2>
        <ul className="space-y-2.5 text-sm text-zinc-700">
          {[
            "Katta maishiy texnika (sovutgich, kir yuvish mashinasi) uyingizning istalgan qavatiga ehtiyotkorlik bilan ko'tarib beriladi.",
            "Mahsulotni qabul qilayotganda tashqi ko'rinishi, butunligi va to'liq komplektatsiyasini kuryer ishtirokida tekshiring.",
            "To'lovni naqd, Uzcard/Humo terminali, Payme, Click yoki Uzum orqali amalga oshirishingiz mumkin.",
            "Har bir buyurtma bilan rasmiy fiskal chek va muhrlangan kafolat taloni taqdim etiladi.",
          ].map((rule) => (
            <li key={rule} className="flex items-start gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
