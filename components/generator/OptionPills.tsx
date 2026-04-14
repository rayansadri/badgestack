import type { Option } from "@/data/badges";

type OptionPillsProps<T extends string> = {
  label: string;
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
};

export function OptionPills<T extends string>({
  label,
  options,
  value,
  onChange
}: OptionPillsProps<T>) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-ink-900">{label}</p>
        <p className="text-xs text-ink-600">Single-click presets</p>
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
        {options.map((option) => {
          const active = option.id === value;

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onChange(option.id)}
              className={[
                "rounded-[22px] border px-4 py-3 text-left transition duration-200",
                active
                  ? "border-ink-950 bg-ink-950 text-white shadow-badge"
                  : "border-black/10 bg-white/70 text-ink-900 hover:border-black/20 hover:bg-white"
              ].join(" ")}
            >
              <span className="block text-sm font-medium">{option.name}</span>
              <span className={["mt-1 block text-xs leading-5", active ? "text-white/72" : "text-ink-600"].join(" ")}>
                {option.description}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
