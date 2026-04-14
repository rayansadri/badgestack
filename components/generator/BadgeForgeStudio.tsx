"use client";

import { useEffect, useMemo, useState } from "react";
import { BadgePreview } from "@/components/preview/BadgePreview";
import { ActionButtons } from "@/components/generator/ActionButtons";
import { BadgeEditorList } from "@/components/generator/BadgeEditorList";
import { BadgeTemplateSelect } from "@/components/generator/BadgeTemplateSelect";
import { OptionPills } from "@/components/generator/OptionPills";
import { badgeTemplates, defaultPrimaryBadgeId, defaultRowBadgeIds, modeOptions, styleOptions, themeOptions, type BadgeMode, type BadgeTemplateId, type BadgeThemeId, type BadgeStyleId } from "@/data/badges";
import { buildEmbedSnippet } from "@/lib/embed/snippets";
import type { BadgeForgeConfig, BadgeInstance } from "@/lib/embed/types";
import { buildStaticHtml } from "@/lib/export/html";
import { buildBadgeSvg } from "@/lib/export/svg";

const templateMap = Object.fromEntries(badgeTemplates.map((template) => [template.id, template]));

const createBadge = (templateId: BadgeTemplateId, suffix: string): BadgeInstance => {
  const template = templateMap[templateId] ?? badgeTemplates[0];

  return {
    id: `${templateId}-${suffix}`,
    templateId,
    value: template.defaultValue ?? ""
  };
};

const initialConfig: BadgeForgeConfig = {
  mode: "row",
  styleId: "minimal",
  themeId: "light",
  badges: [
    createBadge(defaultRowBadgeIds[0], "1"),
    createBadge(defaultRowBadgeIds[1], "2"),
    createBadge(defaultRowBadgeIds[2], "3")
  ]
};

export function BadgeForgeStudio() {
  const [config, setConfig] = useState<BadgeForgeConfig>(initialConfig);
  const [primaryTemplateId, setPrimaryTemplateId] = useState<BadgeTemplateId>(defaultPrimaryBadgeId);
  const [feedback, setFeedback] = useState<string | null>(null);

  const primaryTemplate = useMemo(
    () => templateMap[primaryTemplateId] ?? badgeTemplates[0],
    [primaryTemplateId]
  );

  useEffect(() => {
    setFeedback(null);
  }, [config]);

  const writeClipboard = async (value: string, successMessage: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setFeedback(successMessage);
    } catch {
      setFeedback("Clipboard access was blocked. The export is ready, but the browser did not allow copying.");
    }
  };

  const setMode = (mode: BadgeMode) => {
    setConfig((current) => {
      if (mode === "single") {
        return {
          ...current,
          mode,
          badges: [current.badges[0] ?? createBadge(primaryTemplateId, "single")]
        };
      }

      if (current.badges.length >= 2) {
        return { ...current, mode };
      }

      return {
        ...current,
        mode,
        badges: [
          current.badges[0] ?? createBadge(primaryTemplateId, "single"),
          createBadge("bootstrapped", "auto-2"),
          createBadge("public-beta", "auto-3")
        ]
      };
    });
  };

  const setStyle = (styleId: BadgeStyleId) => {
    setConfig((current) => ({ ...current, styleId }));
  };

  const setTheme = (themeId: BadgeThemeId) => {
    setConfig((current) => ({ ...current, themeId }));
  };

  const replacePrimaryBadge = (templateId: BadgeTemplateId) => {
    const template = templateMap[templateId] ?? badgeTemplates[0];
    setPrimaryTemplateId(templateId);

    setConfig((current) => {
      const nextPrimary = {
        ...(current.badges[0] ?? createBadge(templateId, "primary")),
        templateId,
        value: template.defaultValue ?? ""
      };

      if (current.mode === "single") {
        return { ...current, badges: [nextPrimary] };
      }

      return {
        ...current,
        badges: [nextPrimary, ...current.badges.slice(1)]
      };
    });
  };

  const updateBadgeTemplate = (badgeId: string, templateId: BadgeTemplateId) => {
    const template = templateMap[templateId] ?? badgeTemplates[0];
    setConfig((current) => ({
      ...current,
      badges: current.badges.map((badge) =>
        badge.id === badgeId
          ? {
              ...badge,
              templateId,
              value: template.defaultValue ?? ""
            }
          : badge
      )
    }));
  };

  const updateBadgeValue = (badgeId: string, value: string) => {
    setConfig((current) => ({
      ...current,
      badges: current.badges.map((badge) => (badge.id === badgeId ? { ...badge, value } : badge))
    }));
  };

  const removeBadge = (badgeId: string) => {
    setConfig((current) => {
      const filtered = current.badges.filter((badge) => badge.id !== badgeId);

      return {
        ...current,
        badges: filtered.length > 0 ? filtered : [createBadge(primaryTemplateId, "fallback")]
      };
    });
  };

  const addBadge = () => {
    setConfig((current) => ({
      ...current,
      mode: current.mode === "single" ? "row" : current.mode,
      badges: [...current.badges, createBadge("custom", String(current.badges.length + 1))]
    }));
  };

  const handleDownloadSvg = () => {
    const svg = buildBadgeSvg(config);
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `badgeforge-${config.mode}-${config.themeId}.svg`;
    link.click();
    URL.revokeObjectURL(url);
    setFeedback("SVG downloaded.");
  };

  return (
    <section
      id="generator"
      className="grid gap-8 rounded-[36px] border border-black/8 bg-white/58 p-5 shadow-card backdrop-blur xl:grid-cols-[1.05fr_0.95fr] xl:p-7"
    >
      <div className="space-y-6 rounded-[28px] bg-[#fcfbf8] p-5 ring-1 ring-black/6">
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-subtle text-ink-600">Generator</p>
          <h2 className="font-display text-4xl leading-none text-ink-950 sm:text-5xl">
            Compose badges that feel native to the product, not pasted on top.
          </h2>
          <p className="max-w-2xl text-sm leading-6 text-ink-700">
            Start with a template, tune the tone, then export a single claim, a grouped row, or an inline signature for your site.
          </p>
        </div>

        <div className="grid gap-6">
          <BadgeTemplateSelect value={primaryTemplateId} onChange={replacePrimaryBadge} />
          <OptionPills label="Mode" options={modeOptions} value={config.mode} onChange={setMode} />
          <OptionPills label="Style" options={styleOptions} value={config.styleId} onChange={setStyle} />
          <OptionPills label="Theme" options={themeOptions} value={config.themeId} onChange={setTheme} />

          <div className="rounded-[22px] border border-black/10 bg-white/60 p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-ink-900">Primary template examples</p>
                <p className="mt-1 text-xs leading-5 text-ink-600">
                  {primaryTemplate.examples?.join(" • ") ?? "No extra fill values needed"}
                </p>
              </div>
              <button
                type="button"
                onClick={addBadge}
                className="rounded-full border border-black/10 bg-white px-3 py-2 text-xs font-medium text-ink-900 transition hover:bg-[#fcfbf8]"
              >
                Add badge
              </button>
            </div>
          </div>

          <BadgeEditorList
            badges={config.badges}
            onTemplateChange={updateBadgeTemplate}
            onValueChange={updateBadgeValue}
            onRemove={removeBadge}
          />

          <ActionButtons
            onCopyEmbed={() => writeClipboard(buildEmbedSnippet(config), "Embed snippet copied.")}
            onCopyHtml={() => writeClipboard(buildStaticHtml(config), "Static HTML copied.")}
            onDownloadSvg={handleDownloadSvg}
            feedback={feedback}
          />
        </div>
      </div>

      <div className="space-y-6 rounded-[28px] bg-[#f7f3eb] p-5 ring-1 ring-black/6">
        <BadgePreview config={config} />
      </div>
    </section>
  );
}
