import { ANCIENT_THEME } from './ancient.theme'
import { FUTURISTIC_THEME } from './futuristic.theme'
import { PROFESSIONAL_THEME } from './professional.theme'
import type { ExperienceThemeId, ThemeConfig } from './theme.types'

export const THEME_STORAGE_KEY = 'ehb-selected-theme'
export const COLOR_MODE_STORAGE_KEY = 'ehb-theme'
export const DEFAULT_THEME_ID: ExperienceThemeId = 'ancient'

export const THEMES: Record<ExperienceThemeId, ThemeConfig> = {
  ancient: ANCIENT_THEME,
  professional: PROFESSIONAL_THEME,
  futuristic: FUTURISTIC_THEME,
}

/** Order matches the 3-monolith selector: Left = Ancient, Middle = Professional, Right = Futuristic. */
export const THEME_LIST: ThemeConfig[] = [ANCIENT_THEME, 
  // PROFESSIONAL_THEME, FUTURISTIC_THEME
]

export function isExperienceThemeId(value: string | null): value is ExperienceThemeId {
  return value === 'ancient' || value === 'professional' || value === 'futuristic'
}
