import type { Direction } from '../types/portfolio'

/** Where the visitor types or picks a value. */
export const TYPING_SELECTOR =
  'input, textarea, select, [contenteditable]:not([contenteditable="false"])'

/** The scrollable body of the section currently on screen. */
export function getActiveScroller(): HTMLElement | null {
  return document.querySelector<HTMLElement>('[data-section-scroller][data-active="true"]')
}

export function isWithin(target: EventTarget | null, selector: string): boolean {
  return target instanceof Element && target.closest(selector) !== null
}

/** True when the element still has hidden content in that direction. */
export function canScroll(element: Element | null, direction: Direction): boolean {
  if (!element) return false
  const { overflowY } = getComputedStyle(element)
  if (overflowY !== 'auto' && overflowY !== 'scroll') return false
  // The 1px allowance covers fractional positions on zoomed or high-density screens.
  return direction === 1
    ? element.scrollTop + element.clientHeight < element.scrollHeight - 1
    : element.scrollTop >= 1
}

/**
 * True when the section, or a scrollable box inside it under the pointer,
 * can still scroll. A section change should wait until this is false.
 */
export function canScrollFrom(target: EventTarget | null, direction: Direction): boolean {
  const scroller = getActiveScroller()
  if (!scroller) return false

  let element = target instanceof Element && scroller.contains(target) ? target : scroller
  while (element !== scroller) {
    const { overflowY } = getComputedStyle(element)
    if ((overflowY === 'auto' || overflowY === 'scroll') && canScroll(element, direction)) {
      return true
    }
    element = element.parentElement ?? scroller
  }
  return canScroll(scroller, direction)
}
