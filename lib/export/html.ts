import { getInlineSentence, getStyleClasses, resolveBadgeParts, escapeHtml } from "@/lib/export/render";
import type { BadgeForgeConfig } from "@/lib/embed/types";

export const buildStaticHtml = (config: BadgeForgeConfig) => {
  const style = getStyleClasses(config.styleId, config.themeId);
  const badgeBaseStyle = [
    `display:inline-flex`,
    `align-items:center`,
    `gap:12px`,
    `border:1px solid ${style.palette.border}`,
    `background:${style.palette.elevated}`,
    `color:${style.palette.text}`,
    `padding:12px 14px`,
    `font-size:14px`,
    `line-height:1`,
    `font-weight:${config.styleId === "premium" ? 600 : 550}`
  ];

  if (config.styleId === "brutalist") {
    badgeBaseStyle.push("border-radius:0");
  } else {
    badgeBaseStyle.push("border-radius:999px");
  }

  if (config.styleId === "yc-ish" || config.styleId === "brutalist") {
    badgeBaseStyle.push("text-transform:uppercase", "letter-spacing:0.08em");
  }

  if (config.mode === "inline") {
    return `<div class="badgeforge-inline" style="display:inline-flex;align-items:center;border:1px solid ${style.palette.border};border-radius:20px;background:${style.palette.elevated};padding:12px 16px;color:${style.palette.text};font-size:14px;line-height:1.4;box-shadow:0 12px 30px rgba(16,17,20,0.08);">${escapeHtml(
      getInlineSentence(config)
    )}</div>`;
  }

  const badges = config.badges
    .map((badge) => {
      const parts = resolveBadgeParts(badge);

      return `<span style="${badgeBaseStyle.join(";")}">
  <span style="display:inline-flex;align-items:center;justify-content:center;min-width:44px;height:44px;padding:0 10px;border-radius:${
    config.styleId === "brutalist" ? "0" : config.styleId === "yc-ish" ? "8px" : "14px"
  };background:${style.accentBg};color:${style.accentText};font-size:${config.styleId === "yc-ish" ? "24px" : "13px"};font-weight:700;letter-spacing:0.08em;">${escapeHtml(parts.emblem)}</span>
  <span style="display:inline-flex;flex-direction:column;gap:6px;">
    <span style="font-size:10px;line-height:1;text-transform:uppercase;letter-spacing:0.18em;opacity:0.6;">${escapeHtml(parts.kicker)}</span>
    <span style="font-size:${config.styleId === "premium" ? "22px" : "18px"};line-height:1;font-weight:${config.styleId === "premium" ? "600" : "700"};">${escapeHtml(parts.value)}</span>
  </span>
</span>`;
    })
    .join(config.mode === "row" ? `<span style="display:inline-block;width:10px"></span>` : "");

  return `<div class="badgeforge-${config.mode}" style="display:inline-flex;flex-wrap:wrap;align-items:center;gap:${
    config.mode === "row" ? "10px" : "0"
  }">${badges}</div>`;
};
