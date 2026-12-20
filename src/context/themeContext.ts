import { createContext } from 'react'
import type { ExperienceThemeId, ThemeConfig } from '../themes/theme.types'
import type { Theme, ThemePreference } from '../types/portfolio'

export interface ThemeContextValue {
  /** Active visual experience: Ancient Cinematic or Futuristic Tech. */
  experienceTheme: ExperienceThemeId
  /** Full configuration object for the active experience theme. */
  themeConfig: ThemeConfig
  /** True if a saved theme was found in localStorage on startup. */
  hasSavedTheme: boolean
  /** Switch to a specific experience theme and persist to localStorage. */
  setExperienceTheme: (id: ExperienceThemeId) => void
  /** Toggle between Ancient Cinematic and Futuristic Tech. */
  toggleExperienceTheme: () => void
  /** Legacy light/dark color mode support. */
  theme: Theme
  preference: ThemePreference
  setPreference: (preference: ThemePreference) => void
  toggleTheme: () => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)
