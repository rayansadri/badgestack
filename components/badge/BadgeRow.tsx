import { BadgeChip } from "@/components/badge/BadgeChip";
import { getInlineSentence, getStyleClasses } from "@/lib/export/render";
import type { BadgeForgeConfig } from "@/lib/embed/types";

type BadgeRowProps = {
  config: BadgeForgeConfig;
};

export function BadgeRow({ config }: BadgeRowProps) {
  const style = getStyleClasses(config.styleId, config.themeId);

  if (config.mode === "inline") {
    return (
      <div
        className="inline-flex items-center rounded-[20px] border px-4 py-3 text-[14px] shadow-[0_12px_30px_rgba(16,17,20,0.08)]"
        style={{
          borderColor: style.palette.border,
          backgroundColor: style.palette.elevated,
          color: style.palette.text
        }}
      >
        {getInlineSentence(config)}
      </div>
    );
  }

  return (
    <div className={style.row}>
      {config.badges.map((badge) => (
        <BadgeChip key={badge.id} badge={badge} styleId={config.styleId} themeId={config.themeId} />
      ))}
    </div>
  );
}
