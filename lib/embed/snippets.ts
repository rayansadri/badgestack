import type { BadgeForgeConfig } from "@/lib/embed/types";

const serializeBadges = (config: BadgeForgeConfig) =>
  config.badges
    .map((badge) => `${badge.templateId}:${encodeURIComponent(badge.value)}`)
    .join(",");

export const buildEmbedSnippet = (config: BadgeForgeConfig) => {
  const attrs = [
    `data-badges="${serializeBadges(config)}"`,
    `data-mode="${config.mode}"`,
    `data-style="${config.styleId}"`,
    `data-theme="${config.themeId}"`
  ].join(" ");

  return `<div id="badgeforge-root"></div>
<script src="/embed.js" ${attrs}></script>`;
};
