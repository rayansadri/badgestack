import { badgeTemplates, type BadgeTemplateId } from "@/data/badges";

type BadgeTemplateSelectProps = {
  value: BadgeTemplateId;
  onChange: (value: BadgeTemplateId) => void;
};

export function BadgeTemplateSelect({ value, onChange }: BadgeTemplateSelectProps) {
  return (
    <label className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-ink-900">Primary template</span>
        <span className="text-xs text-ink-600">Default badge starter</span>
      </div>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as BadgeTemplateId)}
        className="w-full rounded-[22px] border border-black/10 bg-white/70 px-4 py-3 text-sm text-ink-950 outline-none transition focus:border-black/20 focus:bg-white"
      >
        {badgeTemplates.map((template) => (
          <option key={template.id} value={template.id}>
            {template.name}
          </option>
        ))}
      </select>
    </label>
  );
}
