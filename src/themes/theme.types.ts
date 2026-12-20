export type ExperienceThemeId = 'ancient' | 'professional' | 'futuristic'

export type ColorMode = 'light' | 'dark'

export interface ThemePaletteSwatch {
  label: string
  hex: string
}

export interface ThemeConfig {
  id: ExperienceThemeId
  name: string
  subtitle: string
  description: string
  highlights: string[]
  palette: ThemePaletteSwatch[]
  fontDisplay: string
  fontBody: string
  previewStyle: {
    background: string
    surface: string
    border: string
    accent: string
    text: string
    muted: string
  }
}
