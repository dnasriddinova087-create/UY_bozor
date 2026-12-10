"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, ShoppingBag, Heart, User } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount, favorites } = useStore();

  const items = [
    { href: "/", label: "Bosh", icon: Home },
    { href: "/catalog", label: "Katalog", icon: LayoutGrid },
    { href: "/cart", label: "Savatcha", icon: ShoppingBag, badge: cartCount },
    { href: "/favorites", label: "Sevimli", icon: Heart, badge: favorites.length },
    { href: "/account", label: "Kabinet", icon: User },
  ];

  return (
    <nav
      aria-label="Mobil navigatsiya"
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-stone-200 bg-white/95 backdrop-blur-lg pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 h-16">
        {items.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname?.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition ${
                active ? "text-zinc-950 font-semibold" : "text-zinc-500"
              }`}
            >
              <div className="relative">
                <Icon
                  className="h-5 w-5"
                  style={active ? { color: "var(--season-primary)" } : undefined}
                />
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold text-white"
                    style={{ backgroundColor: "var(--season-primary)" }}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
