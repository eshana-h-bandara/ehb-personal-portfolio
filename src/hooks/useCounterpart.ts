import { useIsPresent } from 'framer-motion'
import type { SectionDefinition } from '../types/portfolio'
import { useSectionNavigation } from './useSectionNavigation'

/**
 * The section on the other side of the current transition: the one we came from
 * for arriving content, the one we are going to for leaving content. Components
 * use it to decide whether they morph into something or dissolve.
 */
export function useCounterpart(): SectionDefinition | null {
  const isPresent = useIsPresent()
  const { activeSection, previousSection } = useSectionNavigation()
  return isPresent ? previousSection : activeSection
}
