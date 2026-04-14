import { getInlineSentence, getStyleClasses, resolveBadgeParts } from "@/lib/export/render";
import type { BadgeForgeConfig } from "@/lib/embed/types";

const escapeXml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const buildBadgeSvg = (config: BadgeForgeConfig) => {
  const style = getStyleClasses(config.styleId, config.themeId);
  const inlineLabel = config.mode === "inline" ? getInlineSentence(config) : "";
  const badgeParts = config.mode === "inline" ? [] : config.badges.map(resolveBadgeParts);
  const width = config.mode === "single" ? 460 : config.mode === "inline" ? 760 : 820;
  const height = config.mode === "inline" ? 120 : 200;
  const chipRadius = config.styleId === "brutalist" ? 8 : 26;
  const chipHeight = 66;
  let cursorX = 36;

  const chips = badgeParts
    .filter(Boolean)
    .map((parts) => {
      const chipWidth = Math.max(208, 88 + parts.value.length * 8.6);
      const x = cursorX;
      cursorX += chipWidth + 16;

      return `<g transform="translate(${x},66)">
  <rect width="${chipWidth}" height="${chipHeight}" rx="${chipRadius}" fill="${style.palette.elevated}" stroke="${style.palette.border}" />
  <rect x="12" y="11" width="44" height="44" rx="${config.styleId === "brutalist" ? 0 : config.styleId === "yc-ish" ? 8 : 14}" fill="${style.accentBg}" />
  <text x="34" y="${config.styleId === "yc-ish" ? "43" : "38"}" text-anchor="middle" fill="${style.accentText}" font-size="${config.styleId === "yc-ish" ? "24" : "13"}" font-family="Instrument Sans, Arial, sans-serif" font-weight="700">${escapeXml(parts.emblem)}</text>
  <text x="72" y="24" fill="${style.palette.muted}" font-size="10" font-family="Instrument Sans, Arial, sans-serif" letter-spacing="1.8">${escapeXml(parts.kicker.toUpperCase())}</text>
  <text x="72" y="45" fill="${style.palette.text}" font-size="${config.styleId === "premium" ? "22" : "18"}" font-family="${
        config.styleId === "premium" ? "Cormorant Garamond, Georgia, serif" : "Instrument Sans, Arial, sans-serif"
      }" font-weight="${config.styleId === "premium" ? "600" : "700"}">${escapeXml(parts.value)}</text>
</g>`;
    })
    .join("");

  const inlineText = config.mode === "inline" ? escapeXml(inlineLabel) : "";

  return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Badgeforge export">
  <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="28" fill="${style.palette.surface}" stroke="${style.palette.border}" />
  <text x="36" y="42" fill="${style.palette.muted}" font-size="13" font-family="Instrument Sans, Arial, sans-serif" letter-spacing="2.4">BADGEFORGE</text>
  ${
    config.mode === "inline"
      ? `<text x="36" y="78" fill="${style.palette.text}" font-size="26" font-family="${
          config.styleId === "premium" ? "Cormorant Garamond, Georgia, serif" : "Instrument Sans, Arial, sans-serif"
        }" font-weight="${config.styleId === "premium" ? "600" : "550"}">${inlineText}</text>`
      : chips
  }
</svg>`;
};
