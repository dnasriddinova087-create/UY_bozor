"use client";

import React from "react";
import { CheckCircle2, Info, AlertCircle, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function ToastHost() {
  const { toasts, dismissToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-20 right-4 z-[80] flex flex-col gap-2 md:bottom-6 md:right-6 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
    >
      {toasts.map((t) => {
        const Icon =
          t.variant === "error"
            ? AlertCircle
            : t.variant === "info"
            ? Info
            : CheckCircle2;
        const iconColor =
          t.variant === "error"
            ? "text-red-500"
            : t.variant === "info"
            ? "text-sky-500"
            : "text-emerald-500";

        return (
          <div
            key={t.id}
            className="pointer-events-auto flex items-start gap-3 rounded-2xl border border-zinc-200 bg-white/95 backdrop-blur-md p-3.5 shadow-xl animate-fade-up"
          >
            <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${iconColor}`} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-zinc-900">{t.title}</p>
              {t.description && (
                <p className="text-xs text-zinc-500 mt-0.5 line-clamp-2">
                  {t.description}
                </p>
              )}
            </div>
            <button
              onClick={() => dismissToast(t.id)}
              className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
              aria-label="Yopish"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
