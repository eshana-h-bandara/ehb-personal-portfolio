import type { LucideIcon } from 'lucide-react'

/** The colours actually on screen. */
export type Theme = 'light' | 'dark'

/** What the visitor chose. `system` follows the operating system. */
export type ThemePreference = Theme | 'system'

/** 1 = forwards (next section), -1 = backwards (previous section). */
export type Direction = 1 | -1

export type SectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'education'
  | 'projects'
  | 'experience'
  | 'contact'

export interface SectionDefinition {
  id: SectionId
  /** Short text for the navigation bar. */
  label: string
  /** Full heading for the section itself. */
  title: string
  icon: LucideIcon
}
