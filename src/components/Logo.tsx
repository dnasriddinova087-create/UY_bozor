"use client";

import React from "react";

interface LogoProps {
  compact?: boolean;
  dark?: boolean;
}

export function UybozorLogo({ compact = false, dark = false }: LogoProps) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none group">
      <div
        className="relative flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 shadow-sm"
        style={{ backgroundColor: "var(--season-primary)" }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M3.5 11.5L12 4.5L20.5 11.5"
            stroke="var(--season-accent)"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6.2 10.8V18.2C6.2 19.08 6.92 19.8 7.8 19.8H16.2C17.08 19.8 17.8 19.08 17.8 18.2V10.8"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 19.8V14.8C10 14.03 10.63 13.4 11.4 13.4H12.6C13.37 13.4 14 14.03 14 14.8V19.8"
            stroke="var(--season-accent)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display text-base sm:text-lg font-extrabold tracking-tight ${
              dark ? "text-white" : "text-zinc-950"
            }`}
          >
            UY<span style={{ color: "var(--season-accent)" }}>BOZOR</span>
          </span>
          <span
            className={`mt-0.5 hidden sm:block text-[10px] font-medium tracking-wide ${
              dark ? "text-zinc-400" : "text-zinc-500"
            }`}
          >
            Uyingiz uchun barcha narsa
          </span>
        </div>
      )}
    </div>
  );
}
