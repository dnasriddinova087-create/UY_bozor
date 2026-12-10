import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import type { Expense, Order, Product } from "@/types/database";
import { EXPENSE_CATEGORY_LABELS, ORDER_STATUS_META, formatUZS } from "./format";

export function exportOrdersToExcel(orders: Order[]) {
  const rows = orders.map((o) => ({
    "Buyurtma raqami": o.order_number,
    Sana: new Date(o.created_at).toLocaleString("uz-UZ"),
    Mijoz: o.customer_name,
    Telefon: o.customer_phone,
    Holat: ORDER_STATUS_META[o.status]?.label ?? o.status,
    "To'lov usuli": o.payment_method,
    "Yetkazish turi": o.delivery_type === "courier" ? "Kuryer" : "Olib ketish",
    "Jami (UZS)": o.total_amount,
  }));

  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Buyurtmalar");
  XLSX.writeFile(wb, `UYBOZOR_Buyurtmalar_${new Date().toISOString().slice(0, 10)}.xlsx`);
}

export function exportProductsToExcel(products: Product[]) {
  const rows = products.map((p) => ({
    SKU: p.sku,
    Nomi: p.name,
    Kategoriya: p.category_name ?? "",
    Brend: p.brand_name ?? "",
    "Sotuv narxi (UZS)": p.price,
    "Eski narx (UZS)": p.compare_at_price ?? "",
    "Tannarx (UZS)": p.cost_price,
    "Ombor qoldig'i": p.stock,
    "Kafolat (oy)": p.warranty_months,
    Faol: p.is_active ? "Ha" : "Yo'q",
  }));

  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Mahsulotlar");
  XLSX.writeFile(wb, `UYBOZOR_Mahsulotlar_${new Date().toISOString().slice(0, 10)}.xlsx`);
}

export function exportFinanceToExcel(orders: Order[], expenses: Expense[]) {
  const orderRows = orders.map((o) => ({
    "Buyurtma №": o.order_number,
    Mijoz: o.customer_name,
    Holat: ORDER_STATUS_META[o.status]?.label ?? o.status,
    "Summa (UZS)": o.total_amount,
    Sana: o.created_at.slice(0, 10),
  }));

  const expenseRows = expenses.map((e) => ({
    Kategoriya: EXPENSE_CATEGORY_LABELS[e.category] ?? e.category,
    Sarlavha: e.title,
    "Summa (UZS)": e.amount,
    Sana: e.expense_date,
    Izoh: e.notes ?? "",
  }));

  const totalRev = orders
    .filter((o) => o.status !== "cancelled" && o.status !== "refunded")
    .reduce((sum, o) => sum + o.total_amount, 0);
  const totalExp = expenses.reduce((sum, e) => sum + e.amount, 0);

  const summaryRows = [
    { "Ko'rsatkich": "Jami tushum", Qiymat: totalRev },
    { "Ko'rsatkich": "Jami xarajatlar", Qiymat: totalExp },
    { "Ko'rsatkich": "Sof foyda", Qiymat: totalRev - totalExp },
    { "Ko'rsatkich": "Buyurtmalar soni", Qiymat: orders.length },
  ];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(summaryRows), "Xulosa");
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(orderRows), "Savdo");
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(expenseRows), "Xarajatlar");
  XLSX.writeFile(wb, `UYBOZOR_Moliya_Hisoboti_${new Date().toISOString().slice(0, 10)}.xlsx`);
}

export function exportFinanceToPDF(orders: Order[], expenses: Expense[]) {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

  const totalRev = orders
    .filter((o) => o.status !== "cancelled" && o.status !== "refunded")
    .reduce((sum, o) => sum + o.total_amount, 0);
  const totalExp = expenses.reduce((sum, e) => sum + e.amount, 0);
  const netProfit = totalRev - totalExp;

  doc.setFontSize(18);
  doc.text("UYBOZOR — Savdo va Moliyaviy Hisobot", 14, 20);
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(`Sana: ${new Date().toISOString().slice(0, 10)} | Valyuta: UZS`, 14, 27);

  autoTable(doc, {
    startY: 34,
    head: [["Ko'rsatkich", "Qiymat"]],
    body: [
      ["Jami buyurtmalar", `${orders.length} ta`],
      ["Jami tushum", formatUZS(totalRev)],
      ["Jami xarajatlar", formatUZS(totalExp)],
      ["Sof moliyaviy natija", formatUZS(netProfit)],
    ],
    theme: "grid",
    headStyles: { fillColor: [24, 24, 27] },
  });

  const lastY = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? 76;

  doc.setFontSize(13);
  doc.setTextColor(20);
  doc.text("Buyurtmalar ro'yxati", 14, lastY + 12);

  autoTable(doc, {
    startY: lastY + 16,
    head: [["Raqam", "Mijoz", "Telefon", "Holat", "Summa"]],
    body: orders.slice(0, 25).map((o) => [
      o.order_number,
      o.customer_name,
      o.customer_phone,
      ORDER_STATUS_META[o.status]?.label ?? o.status,
      formatUZS(o.total_amount),
    ]),
    styles: { fontSize: 8.5 },
    headStyles: { fillColor: [30, 58, 95] },
  });

  doc.save(`UYBOZOR_Hisobot_${new Date().toISOString().slice(0, 10)}.pdf`);
}
