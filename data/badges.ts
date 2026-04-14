export type BadgeTemplateId =
  | "backed-by"
  | "built-in"
  | "made-in"
  | "bootstrapped"
  | "solo-founder"
  | "tiny-team"
  | "public-beta"
  | "shipping-weekly"
  | "custom";

export type BadgeStyleId = "minimal" | "premium" | "yc-ish" | "brutalist" | "playful";
export type BadgeThemeId = "light" | "dark";
export type BadgeMode = "single" | "row" | "inline";

export type BadgeTemplate = {
  id: BadgeTemplateId;
  name: string;
  pattern: string;
  kind: "static" | "fillable";
  defaultValue?: string;
  examples?: string[];
};

export type Option<T extends string> = {
  id: T;
  name: string;
  description: string;
};

export const badgeTemplates: BadgeTemplate[] = [
  {
    id: "backed-by",
    name: "Backed by [text]",
    pattern: "Backed by {value}",
    kind: "fillable",
    defaultValue: "customers",
    examples: ["customers", "revenue", "obsession"]
  },
  {
    id: "built-in",
    name: "Built in [text]",
    pattern: "Built in {value}",
    kind: "fillable",
    defaultValue: "Toronto",
    examples: ["Toronto", "New York", "SF"]
  },
  {
    id: "made-in",
    name: "Made in [text]",
    pattern: "Made in {value}",
    kind: "fillable",
    defaultValue: "New York",
    examples: ["New York", "Canada", "internet public"]
  },
  {
    id: "bootstrapped",
    name: "Bootstrapped",
    pattern: "Bootstrapped",
    kind: "static"
  },
  {
    id: "solo-founder",
    name: "Solo founder",
    pattern: "Solo founder",
    kind: "static"
  },
  {
    id: "tiny-team",
    name: "Tiny team",
    pattern: "Tiny team",
    kind: "static"
  },
  {
    id: "public-beta",
    name: "Public beta",
    pattern: "Public beta",
    kind: "static"
  },
  {
    id: "shipping-weekly",
    name: "Shipping weekly",
    pattern: "Shipping weekly",
    kind: "static"
  },
  {
    id: "custom",
    name: "Custom",
    pattern: "{value}",
    kind: "fillable",
    defaultValue: "Fueled by delusion",
    examples: ["one founder", "caffeine", "delusion"]
  }
];

export const styleOptions: Option<BadgeStyleId>[] = [
  {
    id: "minimal",
    name: "Minimal",
    description: "Calm, sharp, default-safe for serious product sites."
  },
  {
    id: "premium",
    name: "Premium",
    description: "Softer editorial contrast with a more elevated signature feel."
  },
  {
    id: "yc-ish",
    name: "YC-ish",
    description: "Startup-native and assertive without mimicking any single brand."
  },
  {
    id: "brutalist",
    name: "Brutalist",
    description: "Hard edges, firmer contrast, and zero decorative softness."
  },
  {
    id: "playful",
    name: "Playful",
    description: "Still clean, but slightly more internet-native and expressive."
  }
];

export const themeOptions: Option<BadgeThemeId>[] = [
  {
    id: "light",
    name: "Light",
    description: "For pale surfaces, airy footers, and editorial pages."
  },
  {
    id: "dark",
    name: "Dark",
    description: "For dark layouts, launch pages, and high-contrast sections."
  }
];

export const modeOptions: Option<BadgeMode>[] = [
  {
    id: "single",
    name: "Single badge",
    description: "One compact claim, optimized for a focused signal."
  },
  {
    id: "row",
    name: "Badge row",
    description: "A grouped set for launch pages and about sections."
  },
  {
    id: "inline",
    name: "Inline signature",
    description: "A footer-like sentence row with separators."
  }
];

export const defaultPrimaryBadgeId: BadgeTemplateId = "backed-by";
export const defaultRowBadgeIds: BadgeTemplateId[] = ["built-in", "bootstrapped", "public-beta"];
