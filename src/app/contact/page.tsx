"use client";

import React, { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function ContactPage() {
  const { pushToast } = useStore();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+998 ");
  const [subject, setSubject] = useState("Mahsulot bo'yicha maslahat");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    pushToast({
      title: "Murojaatingiz qabul qilindi!",
      description: "Mutaxassisimiz 15 daqiqa ichida bog'lanadi.",
      variant: "success",
    });
    setName("");
    setPhone("+998 ");
    setMessage("");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="max-w-2xl mb-10">
        <p
          className="text-xs font-bold uppercase tracking-widest mb-1"
          style={{ color: "var(--season-primary)" }}
        >
          Qo&apos;llab-quvvatlash markazi
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-zinc-950">
          Biz bilan bog&apos;laning
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 mt-2">
          Savollaringiz bormi? Operatorlarimiz har kuni 09:00 dan 22:00 gacha
          xizmatingizda.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-4">
          {[
            {
              icon: Phone,
              title: "Telefon markazi",
              line1: "+998 71 200 70 01",
              line2: "+998 90 123 45 01 (Telegram)",
            },
            {
              icon: Mail,
              title: "Elektron pochta",
              line1: "info@uybozor.uz",
              line2: "support@uybozor.uz",
            },
            {
              icon: MapPin,
              title: "Bosh ofis va Flagship",
              line1: "Toshkent sh., Chilonzor tumani",
              line2: "Bunyodkor shoh ko'chasi 15A",
            },
            {
              icon: Clock,
              title: "Ish vaqti",
              line1: "Dushanba – Yakshanba: 09:00 – 22:00",
              line2: "Toshkent vaqti (Asia/Tashkent)",
            },
          ].map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.title}
                className="rounded-2xl border border-stone-200 bg-white p-5 flex items-start gap-4"
              >
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white"
                  style={{ backgroundColor: "var(--season-primary)" }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-sm font-bold text-zinc-950">
                    {c.title}
                  </h2>
                  <p className="text-sm font-semibold text-zinc-800 mt-0.5">
                    {c.line1}
                  </p>
                  <p className="text-xs text-zinc-500">{c.line2}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-7 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
          {sent ? (
            <div className="py-10 text-center space-y-3">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
              <h2 className="font-display text-xl font-extrabold text-zinc-950">
                Xabaringiz yuborildi!
              </h2>
              <p className="text-sm text-zinc-600">
                UYBOZOR operatori tez orada siz bilan bog&apos;lanadi.
              </p>
              <button
                onClick={() => setSent(false)}
                className="mt-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-xs font-bold text-white cursor-pointer"
              >
                Yana xabar yuborish
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-display text-xl font-extrabold text-zinc-950">
                Xabar qoldirish
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                    Ismingiz *
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ismingiz"
                    className="w-full h-11 rounded-xl border border-stone-200 px-3.5 text-sm focus:border-zinc-900 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                    Telefon raqam *
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full h-11 rounded-xl border border-stone-200 px-3.5 text-sm focus:border-zinc-900 focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                  Mavzu
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full h-11 rounded-xl border border-stone-200 bg-white px-3.5 text-sm focus:border-zinc-900 focus:outline-none"
                >
                  <option>Mahsulot bo&apos;yicha maslahat</option>
                  <option>Buyurtma holati haqida</option>
                  <option>Kafolat va servis xizmati</option>
                  <option>Korporativ hamkorlik</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                  Xabar matni *
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Savolingizni batafsil yozing..."
                  className="w-full rounded-xl border border-stone-200 p-3.5 text-sm focus:border-zinc-900 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white cursor-pointer"
                style={{ backgroundColor: "var(--season-primary)" }}
              >
                <Send className="h-4 w-4" /> Yuborish
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
