"use client";

import React, { useState } from "react";
import { MapPin, Phone, Clock, Navigation, Store } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function StoresPage() {
  const { branches } = useStore();
  const [selectedId, setSelectedId] = useState(branches[0]?.id || "");
  const selected = branches.find((b) => b.id === selectedId) ?? branches[0];

  const mapUrl = selected
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${selected.lng - 0.03}%2C${selected.lat - 0.02}%2C${selected.lng + 0.03}%2C${selected.lat + 0.02}&layer=mapnik&marker=${selected.lat}%2C${selected.lng}`
    : "";

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div>
        <p
          className="text-xs font-bold uppercase tracking-widest mb-1"
          style={{ color: "var(--season-primary)" }}
        >
          Filiallar tarmog&apos;i
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-zinc-950">
          Do&apos;konlar xaritasi
        </h1>
        <p className="text-sm text-zinc-600 mt-1.5">
          Barcha UYBOZOR showroom va buyurtmalarni olib ketish punktlari manzillari.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-3">
          {branches.map((branch) => {
            const active = selected?.id === branch.id;
            return (
              <button
                key={branch.id}
                onClick={() => setSelectedId(branch.id)}
                className={`w-full text-left rounded-2xl border p-5 transition cursor-pointer ${
                  active
                    ? "border-zinc-950 bg-white shadow-md"
                    : "border-stone-200 bg-white/80 hover:bg-white"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Store
                      className="h-4 w-4 shrink-0"
                      style={{ color: "var(--season-primary)" }}
                    />
                    <h2 className="font-display text-base font-bold text-zinc-950">
                      {branch.name}
                    </h2>
                  </div>
                  <span className="rounded-md bg-stone-100 px-2 py-0.5 text-[11px] font-mono font-semibold text-zinc-600">
                    {branch.code}
                  </span>
                </div>

                <div className="mt-3 space-y-1.5 text-xs text-zinc-600">
                  <p className="flex items-start gap-2">
                    <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5 text-zinc-400" />
                    {branch.city}, {branch.address}
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                    {branch.working_hours}
                  </p>
                  <p className="flex items-center gap-2 font-semibold text-zinc-900">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                    {branch.phone}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 rounded-3xl border border-stone-200 bg-white overflow-hidden shadow-sm">
          {selected && (
            <>
              <div className="h-[380px] sm:h-[460px] w-full bg-stone-100">
                <iframe
                  title={selected.name}
                  src={mapUrl}
                  className="h-full w-full border-0"
                  loading="lazy"
                />
              </div>
              <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-stone-200">
                <div>
                  <h3 className="font-display font-bold text-zinc-950">
                    {selected.name}
                  </h3>
                  <p className="text-xs text-zinc-600">{selected.address}</p>
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${selected.lat},${selected.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white shrink-0"
                  style={{ backgroundColor: "var(--season-primary)" }}
                >
                  <Navigation className="h-4 w-4" /> Yo&apos;nalish olish
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
