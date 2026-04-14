import { badgeTemplates, type BadgeStyleId, type BadgeThemeId } from "@/data/badges";
import type { BadgeForgeConfig, BadgeInstance } from "@/lib/embed/types";

export const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export const resolveBadgeText = (badge: BadgeInstance) => {
  const template = badgeTemplates.find((item) => item.id === badge.templateId) ?? badgeTemplates[0];
  const raw = template.kind === "fillable" ? template.pattern.replace("{value}", badge.value.trim() || template.defaultValue || "") : template.pattern;

  return raw.trim();
};

export const resolveBadgeParts = (badge: BadgeInstance) => {
  const template = badgeTemplates.find((item) => item.id === badge.templateId) ?? badgeTemplates[0];
  const fallback = template.defaultValue ?? "";

  switch (template.id) {
    case "backed-by":
      return { kicker: "Backed by", value: badge.value.trim() || fallback || "customers", emblem: "B" };
    case "built-in":
      return { kicker: "Built in", value: badge.value.trim() || fallback || "Toronto", emblem: "I" };
    case "made-in":
      return { kicker: "Made in", value: badge.value.trim() || fallback || "New York", emblem: "M" };
    case "bootstrapped":
      return { kicker: "Independent", value: "Bootstrapped", emblem: "BT" };
    case "solo-founder":
      return { kicker: "Founder mode", value: "Solo founder", emblem: "SF" };
    case "tiny-team":
      return { kicker: "Company shape", value: "Tiny team", emblem: "TT" };
    case "public-beta":
      return { kicker: "Status", value: "Public beta", emblem: "PB" };
    case "shipping-weekly":
      return { kicker: "Cadence", value: "Shipping weekly", emblem: "SW" };
    case "custom":
      return { kicker: "Custom", value: badge.value.trim() || fallback || "Fueled by delusion", emblem: "C" };
    default:
      return { kicker: "Badge", value: resolveBadgeText(badge), emblem: "B" };
  }
};

const palette = {
  light: {
    surface: "#fbfaf8",
    elevated: "#ffffff",
    text: "#17191d",
    muted: "#5c6675",
    border: "#d8d2c8",
    accent: "#efe7d8",
    glow: "rgba(24, 26, 31, 0.08)"
  },
  dark: {
    surface: "#121419",
    elevated: "#171b21",
    text: "#f6f4ef",
    muted: "#b8bfca",
    border: "#303844",
    accent: "#222933",
    glow: "rgba(0, 0, 0, 0.28)"
  }
} as const satisfies Record<BadgeThemeId, Record<string, string>>;

export const getStyleClasses = (styleId: BadgeStyleId, themeId: BadgeThemeId) => {
  const tone = palette[themeId];

  const styles: Record<
    BadgeStyleId,
    {
      badge: string;
      row: string;
      kicker: string;
      value: string;
      emblemWrap: string;
      emblemText: string;
      separator: string;
      shell: string;
      accentBg: string;
      accentText: string;
    }
  > = {
    minimal: {
      badge: `rounded-[22px] border px-3 py-3 text-[14px]`,
      row: "flex flex-wrap items-center gap-2.5",
      kicker: "text-[10px] font-medium uppercase tracking-[0.18em] opacity-60",
      value: "text-[18px] font-semibold tracking-[-0.03em]",
      emblemWrap: "h-11 w-11 rounded-[14px]",
      emblemText: "text-[13px] font-semibold tracking-[0.08em]",
      separator: `text-[13px] ${themeId === "dark" ? "text-white/28" : "text-black/28"}`,
      shell: "shadow-[0_12px_30px_rgba(16,17,20,0.08)]",
      accentBg: themeId === "dark" ? "#232a35" : "#f2ebe0",
      accentText: themeId === "dark" ? "#f4f0e7" : "#17191d"
    },
    premium: {
      badge: `rounded-[24px] border px-3 py-3 text-[14px]`,
      row: "flex flex-wrap items-center gap-2.5",
      kicker: "text-[10px] font-medium uppercase tracking-[0.22em] opacity-60",
      value: "font-display text-[22px] leading-none tracking-[0.01em]",
      emblemWrap: "h-12 w-12 rounded-[16px]",
      emblemText: "text-[14px] font-semibold tracking-[0.08em]",
      separator: `text-[13px] ${themeId === "dark" ? "text-white/28" : "text-black/28"}`,
      shell: "shadow-[0_16px_38px_rgba(16,17,20,0.08)]",
      accentBg: themeId === "dark" ? "#242b36" : "#efe7d7",
      accentText: themeId === "dark" ? "#f7f3ec" : "#1b1d21"
    },
    "yc-ish": {
      badge: `rounded-[18px] border px-3 py-3 text-[14px]`,
      row: "flex flex-wrap items-center gap-2",
      kicker: "text-[10px] font-semibold uppercase tracking-[0.16em] opacity-70",
      value: "text-[18px] font-semibold tracking-[-0.03em]",
      emblemWrap: "h-12 w-12 rounded-[8px]",
      emblemText: "text-[24px] font-medium leading-none",
      separator: `text-[11px] font-semibold ${themeId === "dark" ? "text-white/32" : "text-black/32"}`,
      shell: "shadow-[0_14px_26px_rgba(16,17,20,0.10)]",
      accentBg: "#ff6a21",
      accentText: "#fffaf5"
    },
    brutalist: {
      badge: `rounded-none border px-3 py-3 text-[14px]`,
      row: "flex flex-wrap items-center gap-2",
      kicker: "text-[10px] font-semibold uppercase tracking-[0.16em] opacity-60",
      value: "text-[17px] font-black uppercase tracking-[0.02em]",
      emblemWrap: "h-11 w-11 rounded-none",
      emblemText: "text-[14px] font-black uppercase tracking-[0.1em]",
      separator: `text-[12px] font-semibold ${themeId === "dark" ? "text-white/36" : "text-black/36"}`,
      shell: "shadow-[6px_6px_0_rgba(16,17,20,0.16)]",
      accentBg: themeId === "dark" ? "#f4f0e8" : "#17191d",
      accentText: themeId === "dark" ? "#17191d" : "#f4f0e8"
    },
    playful: {
      badge: `rounded-[24px] border px-3 py-3 text-[14px]`,
      row: "flex flex-wrap items-center gap-2.5",
      kicker: "text-[10px] font-medium uppercase tracking-[0.18em] opacity-60",
      value: "text-[18px] font-semibold tracking-[-0.03em]",
      emblemWrap: "h-11 w-11 rounded-[16px] rotate-[-4deg]",
      emblemText: "text-[13px] font-bold tracking-[0.08em]",
      separator: `text-[13px] ${themeId === "dark" ? "text-white/32" : "text-black/32"}`,
      shell: "shadow-[0_16px_30px_rgba(16,17,20,0.10)]",
      accentBg: themeId === "dark" ? "#2a3140" : "#dff2ea",
      accentText: themeId === "dark" ? "#f0fbf7" : "#11312b"
    }
  };

  return {
    ...styles[styleId],
    palette: tone
  };
};

export const getInlineSentence = (config: BadgeForgeConfig) =>
  config.badges.map(resolveBadgeText).filter(Boolean).join(" · ");
