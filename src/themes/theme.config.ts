import { ANCIENT_THEME } from './ancient.theme'
import type { ExperienceThemeId, ThemeConfig } from './theme.types'

export const THEME_STORAGE_KEY = 'ehb-selected-theme'
export const COLOR_MODE_STORAGE_KEY = 'ehb-theme'
export const DEFAULT_THEME_ID: ExperienceThemeId = 'ancient'

export const THEMES: Record<ExperienceThemeId, ThemeConfig> = {
  ancient: ANCIENT_THEME,
}

export const THEME_LIST: ThemeConfig[] = [ANCIENT_THEME]

export function isExperienceThemeId(value: string | null): value is ExperienceThemeId {
  return value === 'ancient'
}
