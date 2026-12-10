import type { OrderStatus, PaymentMethod, PaymentStatus } from "@/types/database";

export function formatUZS(amount: number): string {
  const rounded = Math.round(amount || 0);
  return `${rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} so'm`;
}

export function formatDateUz(dateStr: string): string {
  try {
    return new Intl.DateTimeFormat("uz-Latn-UZ", {
      timeZone: "Asia/Tashkent",
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(dateStr));
  } catch {
    return dateStr;
  }
}

export function getDiscountPercent(price: number, compareAt?: number | null): number {
  if (!compareAt || compareAt <= price) return 0;
  return Math.round(((compareAt - price) / compareAt) * 100);
}

export function getMonthlyInstallment(price: number, months = 12): number {
  return Math.ceil(price / months / 1000) * 1000;
}

export const ORDER_STATUS_META: Record<
  OrderStatus,
  { label: string; color: string; bg: string }
> = {
  pending: { label: "Kutilmoqda", color: "#B45309", bg: "#FEF3C7" },
  confirmed: { label: "Tasdiqlandi", color: "#1D4ED8", bg: "#DBEAFE" },
  preparing: { label: "Tayyorlanmoqda", color: "#6D28D9", bg: "#EDE9FE" },
  delivering: { label: "Yetkazilmoqda", color: "#0369A1", bg: "#E0F2FE" },
  delivered: { label: "Yetkazildi", color: "#15803D", bg: "#DCFCE7" },
  cancelled: { label: "Bekor qilindi", color: "#B91C1C", bg: "#FEE2E2" },
  refunded: { label: "Qaytarildi", color: "#52525B", bg: "#F4F4F5" },
};

export const PAYMENT_STATUS_META: Record<
  PaymentStatus,
  { label: string; color: string; bg: string }
> = {
  unpaid: { label: "To'lanmagan", color: "#B45309", bg: "#FEF3C7" },
  partial: { label: "Qisman to'langan", color: "#1D4ED8", bg: "#DBEAFE" },
  paid: { label: "To'langan", color: "#15803D", bg: "#DCFCE7" },
  refunded: { label: "Qaytarilgan", color: "#52525B", bg: "#F4F4F5" },
};

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  cash: "Naqd pul (yetkazganda)",
  card_on_delivery: "Plastik karta (terminal orqali)",
  payme: "Payme orqali onlayn",
  click: "Click orqali onlayn",
  uzum: "Uzum Bank / Nasiya",
  installment: "Muddatli to'lov (0% / 12 oy)",
};

export const EXPENSE_CATEGORY_LABELS: Record<string, string> = {
  rent: "Ijara",
  salary: "Ish haqi",
  logistics: "Logistika",
  marketing: "Marketing",
  utilities: "Kommunal",
  procurement: "Xarid / Ombor",
  other: "Boshqa",
};

export const ROLE_LABELS: Record<string, string> = {
  super_admin: "Super Admin",
  admin: "Administrator",
  manager: "Menejer",
  warehouse: "Omborchi",
  courier: "Kuryer",
  support: "Qo'llab-quvvatlash",
  customer: "Mijoz",
};
