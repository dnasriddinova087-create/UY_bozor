import type { SeasonKey, SeasonalSetting } from "@/types/database";

export interface SeasonVisualMeta {
  key: SeasonKey;
  labelUz: string;
  monthsUz: string;
  ambientGradient: string;
  badgeBg: string;
  badgeText: string;
  heroOverlay: string;
  defaultPrimary: string;
  defaultAccent: string;
  defaultTint: string;
  particleSymbol: string;
}

export const SEASON_VISUALS: Record<SeasonKey, SeasonVisualMeta> = {
  winter: {
    key: "winter",
    labelUz: "Qish mavsumi",
    monthsUz: "Dekabr — Fevral",
    ambientGradient: "linear-gradient(135deg, #0F1F38 0%, #1E3A5F 52%, #1E293B 100%)",
    badgeBg: "#E0F2FE",
    badgeText: "#0369A1",
    heroOverlay: "linear-gradient(95deg, rgba(15, 23, 42, 0.88) 0%, rgba(30, 58, 95, 0.62) 55%, rgba(15, 23, 42, 0.18) 100%)",
    defaultPrimary: "#1E3A5F",
    defaultAccent: "#0EA5E9",
    defaultTint: "#F0F6FC",
    particleSymbol: "❄",
  },
  spring: {
    key: "spring",
    labelUz: "Bahor mavsumi",
    monthsUz: "Mart — May",
    ambientGradient: "linear-gradient(135deg, #0F3D26 0%, #14532D 52%, #1B4332 100%)",
    badgeBg: "#DCFCE7",
    badgeText: "#15803D",
    heroOverlay: "linear-gradient(95deg, rgba(15, 41, 28, 0.86) 0%, rgba(20, 83, 45, 0.56) 55%, rgba(15, 41, 28, 0.14) 100%)",
    defaultPrimary: "#14532D",
    defaultAccent: "#10B981",
    defaultTint: "#F2FAF5",
    particleSymbol: "✦",
  },
  summer: {
    key: "summer",
    labelUz: "Yoz mavsumi",
    monthsUz: "Iyun — Avgust",
    ambientGradient: "linear-gradient(135deg, #6C230C 0%, #9A3412 52%, #7C2D12 100%)",
    badgeBg: "#FEF3C7",
    badgeText: "#B45309",
    heroOverlay: "linear-gradient(95deg, rgba(44, 18, 8, 0.86) 0%, rgba(154, 52, 18, 0.54) 55%, rgba(44, 18, 8, 0.14) 100%)",
    defaultPrimary: "#9A3412",
    defaultAccent: "#F59E0B",
    defaultTint: "#FFFBF2",
    particleSymbol: "☀",
  },
  autumn: {
    key: "autumn",
    labelUz: "Kuz mavsumi",
    monthsUz: "Sentabr — Noyabr",
    ambientGradient: "linear-gradient(135deg, #4A1C0B 0%, #7C2D12 52%, #5C2810 100%)",
    badgeBg: "#FFEDD5",
    badgeText: "#C2410C",
    heroOverlay: "linear-gradient(95deg, rgba(38, 17, 9, 0.88) 0%, rgba(124, 45, 18, 0.58) 55%, rgba(38, 17, 9, 0.16) 100%)",
    defaultPrimary: "#7C2D12",
    defaultAccent: "#D97706",
    defaultTint: "#FDF7F2",
    particleSymbol: "🍂",
  },
};

/**
 * O'zbekiston (Asia/Tashkent) vaqti bo'yicha joriy faslni avtomatik aniqlaydi.
 */
export function getUzbekistanSeason(date: Date = new Date()): SeasonKey {
  try {
    const monthStr = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Tashkent",
      month: "numeric",
    }).format(date);
    const month = parseInt(monthStr, 10);
    if (month === 12 || month === 1 || month === 2) return "winter";
    if (month >= 3 && month <= 5) return "spring";
    if (month >= 6 && month <= 8) return "summer";
    return "autumn";
  } catch {
    const month = date.getMonth() + 1;
    if (month === 12 || month === 1 || month === 2) return "winter";
    if (month >= 3 && month <= 5) return "spring";
    if (month >= 6 && month <= 8) return "summer";
    return "autumn";
  }
}

export function getTashkentDateDisplay(date: Date = new Date()): string {
  try {
    return new Intl.DateTimeFormat("uz-Latn-UZ", {
      timeZone: "Asia/Tashkent",
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  } catch {
    return date.toLocaleString();
  }
}

export function resolveActiveSeason(settings: SeasonalSetting[]): {
  season: SeasonKey;
  setting: SeasonalSetting;
  isAuto: boolean;
} {
  const autoSeason = getUzbekistanSeason();
  const overrideRow = settings.find((s) => !s.is_auto_mode && s.active_override_season);
  const season = overrideRow?.active_override_season ?? autoSeason;
  const setting =
    settings.find((s) => s.season === season) ??
    settings[0];
  return {
    season,
    setting,
    isAuto: !overrideRow,
  };
}
