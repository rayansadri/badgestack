import { getStyleClasses, resolveBadgeParts } from "@/lib/export/render";
import type { BadgeInstance } from "@/lib/embed/types";
import type { BadgeStyleId, BadgeThemeId } from "@/data/badges";

type BadgeChipProps = {
  badge: BadgeInstance;
  styleId: BadgeStyleId;
  themeId: BadgeThemeId;
};

export function BadgeChip({ badge, styleId, themeId }: BadgeChipProps) {
  const style = getStyleClasses(styleId, themeId);
  const parts = resolveBadgeParts(badge);

  return (
    <span
      className={[
        "inline-flex items-center gap-3 border transition-colors",
        style.badge,
        style.shell
      ].join(" ")}
      style={{
        borderColor: style.palette.border,
        backgroundColor: style.palette.elevated,
        color: style.palette.text
      }}
    >
      <span
        className={[
          "inline-flex shrink-0 items-center justify-center",
          style.emblemWrap
        ].join(" ")}
        style={{
          backgroundColor: style.accentBg,
          color: style.accentText
        }}
      >
        <span className={style.emblemText}>{parts.emblem}</span>
      </span>
      <span className="min-w-0">
        <span className={["block whitespace-nowrap", style.kicker].join(" ")}>{parts.kicker}</span>
        <span className={["block whitespace-nowrap leading-none", style.value].join(" ")}>{parts.value}</span>
      </span>
    </span>
  );
}
