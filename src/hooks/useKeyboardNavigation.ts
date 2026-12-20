import { useEffect } from 'react'
import type { Direction } from '../types/portfolio'
import { canScroll, getActiveScroller, isWithin, TYPING_SELECTOR } from './scrollBoundary'
import { useSectionNavigation } from './useSectionNavigation'

const KEY_DIRECTIONS: Partial<Record<string, Direction>> = {
  ArrowDown: 1,
  PageDown: 1,
  ArrowUp: -1,
  PageUp: -1,
}

const ARROW_SCROLL_PX = 80
const PAGE_SCROLL_RATIO = 0.85

/** Controls that use these keys themselves. Plain buttons and links do not. */
const IGNORED = [
  TYPING_SELECTOR,
  'audio',
  'video',
  '[role="slider"]',
  '[role="listbox"]',
  '[role="menu"]',
  '[role="tablist"]',
  '[role="radiogroup"]',
  '[role="grid"]',
  '[role="dialog"]',
].join(', ')

export function useKeyboardNavigation(): void {
  const { step, goTo, sections } = useSectionNavigation()

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      if (isWithin(event.target, IGNORED)) return

      if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault()
        goTo(event.key === 'Home' ? 0 : sections.length - 1)
        return
      }

      const direction = KEY_DIRECTIONS[event.key]
      if (!direction) return
      event.preventDefault()

      // Scroll through a tall section before leaving it.
      const scroller = getActiveScroller()
      if (scroller && canScroll(scroller, direction)) {
        const distance = event.key.startsWith('Page')
          ? scroller.clientHeight * PAGE_SCROLL_RATIO
          : ARROW_SCROLL_PX
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        scroller.scrollBy({
          top: direction * distance,
          behavior: reducedMotion || event.repeat ? 'auto' : 'smooth',
        })
        return
      }

      // Holding a key down must not race through sections.
      if (!event.repeat) step(direction)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [step, goTo, sections])
}
