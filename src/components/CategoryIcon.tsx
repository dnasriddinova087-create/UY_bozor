"use client";

import React from "react";
import {
  Refrigerator,
  Coffee,
  UtensilsCrossed,
  Soup,
  Home,
  Lamp,
  Package,
} from "lucide-react";

export function CategoryIcon({
  name,
  className = "h-5 w-5",
}: {
  name?: string;
  className?: string;
}) {
  switch (name) {
    case "Refrigerator":
      return <Refrigerator className={className} />;
    case "Coffee":
      return <Coffee className={className} />;
    case "UtensilsCrossed":
      return <UtensilsCrossed className={className} />;
    case "Soup":
      return <Soup className={className} />;
    case "Home":
      return <Home className={className} />;
    case "Lamp":
      return <Lamp className={className} />;
    default:
      return <Package className={className} />;
  }
}
