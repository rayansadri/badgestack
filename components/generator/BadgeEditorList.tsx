import { badgeTemplates } from "@/data/badges";
import type { BadgeInstance } from "@/lib/embed/types";

type BadgeEditorListProps = {
  badges: BadgeInstance[];
  onTemplateChange: (badgeId: string, templateId: BadgeInstance["templateId"]) => void;
  onValueChange: (badgeId: string, value: string) => void;
  onRemove: (badgeId: string) => void;
};

export function BadgeEditorList({
  badges,
  onTemplateChange,
  onValueChange,
  onRemove
}: BadgeEditorListProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-ink-900">Active badges</p>
        <p className="text-xs text-ink-600">Edit the row directly</p>
      </div>
      <div className="space-y-3">
        {badges.map((badge, index) => {
          const template = badgeTemplates.find((item) => item.id === badge.templateId) ?? badgeTemplates[0];

          return (
            <div key={badge.id} className="rounded-[22px] border border-black/10 bg-white/65 p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.18em] text-ink-600">Badge {index + 1}</p>
                <button
                  type="button"
                  onClick={() => onRemove(badge.id)}
                  className="text-xs font-medium text-ink-700 transition hover:text-ink-950"
                >
                  Remove
                </button>
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-[1.1fr_0.9fr]">
                <select
                  value={badge.templateId}
                  onChange={(event) => onTemplateChange(badge.id, event.target.value as BadgeInstance["templateId"])}
                  className="rounded-[18px] border border-black/10 bg-white px-3 py-3 text-sm text-ink-950 outline-none transition focus:border-black/20"
                >
                  {badgeTemplates.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.name}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={badge.value}
                  onChange={(event) => onValueChange(badge.id, event.target.value)}
                  disabled={template.kind === "static"}
                  placeholder={template.defaultValue ?? "Edit value"}
                  className="rounded-[18px] border border-black/10 bg-white px-3 py-3 text-sm text-ink-950 outline-none transition disabled:cursor-not-allowed disabled:bg-[#f4f1eb] disabled:text-ink-500 focus:border-black/20"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
