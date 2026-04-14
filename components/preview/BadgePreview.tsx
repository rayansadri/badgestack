import { BadgeRow } from "@/components/badge/BadgeRow";
import { getInlineSentence, getStyleClasses } from "@/lib/export/render";
import type { BadgeForgeConfig } from "@/lib/embed/types";

type BadgePreviewProps = {
  config: BadgeForgeConfig;
};

export function BadgePreview({ config }: BadgePreviewProps) {
  const style = getStyleClasses(config.styleId, config.themeId);

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-subtle text-ink-600">Live preview</p>
          <h3 className="mt-2 text-xl font-medium text-ink-950">Badge system</h3>
        </div>
        <div className="text-right text-sm text-ink-600">
          <p>{config.mode === "single" ? "Single claim" : config.mode === "row" ? "Grouped row" : "Inline signature"}</p>
          <p className="mt-1">{config.badges.length} active badge{config.badges.length === 1 ? "" : "s"}</p>
        </div>
      </div>

      <div className="rounded-[32px] bg-[linear-gradient(180deg,#ebe4d7_0%,#f9f6ef_100%)] p-5 ring-1 ring-black/6">
        <div
          className="badgeforge-shell rounded-[28px] p-5 sm:p-8"
          style={{
            backgroundColor: style.palette.surface
          }}
        >
          <div className="space-y-5">
            <div>
              <p style={{ color: style.palette.muted }} className="text-xs uppercase tracking-[0.24em]">
                Placement preview
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div
                className="rounded-[18px] px-4 py-3"
                style={{ backgroundColor: style.palette.elevated, border: `1px solid ${style.palette.border}` }}
              >
                <p className="text-[10px] uppercase tracking-[0.18em]" style={{ color: style.palette.muted }}>
                  Feel
                </p>
                <p className="mt-2 text-sm font-medium" style={{ color: style.palette.text }}>
                  More memorable, more signal-like
                </p>
              </div>
              <div
                className="rounded-[18px] px-4 py-3"
                style={{ backgroundColor: style.palette.elevated, border: `1px solid ${style.palette.border}` }}
              >
                <p className="text-[10px] uppercase tracking-[0.18em]" style={{ color: style.palette.muted }}>
                  Structure
                </p>
                <p className="mt-2 text-sm font-medium" style={{ color: style.palette.text }}>
                  Strong icon block plus text hierarchy
                </p>
              </div>
              <div
                className="rounded-[18px] px-4 py-3"
                style={{ backgroundColor: style.palette.elevated, border: `1px solid ${style.palette.border}` }}
              >
                <p className="text-[10px] uppercase tracking-[0.18em]" style={{ color: style.palette.muted }}>
                  Fit
                </p>
                <p className="mt-2 text-sm font-medium" style={{ color: style.palette.text }}>
                  Built for launch pages and product sites
                </p>
              </div>
            </div>
            <div
              className="rounded-[22px] px-4 py-5"
              style={{
                backgroundColor: config.themeId === "dark" ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.55)"
              }}
            >
              <BadgeRow config={config} />
            </div>

            <div className="grid gap-3 rounded-[22px] border border-black/6 bg-white/55 p-4 text-sm text-ink-700 sm:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-ink-600">Suggested use</p>
                <p className="mt-2 font-medium text-ink-950">
                  {config.mode === "single" ? "Footer or hero accent" : config.mode === "row" ? "Launch page cluster" : "Inline site signature"}
                </p>
                <p className="mt-1 text-xs leading-5">
                  {config.mode === "inline" ? getInlineSentence(config) : "Built for product pages, about pages, and founder sites."}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-ink-600">System note</p>
                <p className="mt-2 text-xs leading-5">
                  Styles are shared across single badges, grouped rows, and inline signatures so the export model stays consistent when Phase 2 adds the public embed runtime.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
