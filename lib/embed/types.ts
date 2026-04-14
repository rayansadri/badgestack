import type {
  BadgeMode,
  BadgeStyleId,
  BadgeTemplateId,
  BadgeThemeId
} from "@/data/badges";

export type BadgeInstance = {
  id: string;
  templateId: BadgeTemplateId;
  value: string;
};

export type BadgeForgeConfig = {
  mode: BadgeMode;
  styleId: BadgeStyleId;
  themeId: BadgeThemeId;
  badges: BadgeInstance[];
};
