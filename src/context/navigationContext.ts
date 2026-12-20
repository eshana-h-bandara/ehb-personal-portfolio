import { createContext } from 'react'
import type { Direction, SectionDefinition } from '../types/portfolio'

export interface NavigationContextValue {
  sections: readonly SectionDefinition[]
  activeIndex: number
  activeSection: SectionDefinition
  previousSection: SectionDefinition | null
  direction: Direction
  /** Jump to a section (clicks, Home / End). Waits for a running transition. */
  goTo: (index: number) => void
  /** Move one section (gestures). Ignored while a transition is running. */
  step: (direction: Direction) => void
}

export const NavigationContext = createContext<NavigationContextValue | null>(null)
