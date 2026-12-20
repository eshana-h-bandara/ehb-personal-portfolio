import { useEffect } from 'react'
import { GESTURE_GAP_MS, WHEEL_THRESHOLD_PX } from '../data/motion'
import { canScrollFrom, isWithin, TYPING_SELECTOR } from './scrollBoundary'
import { useSectionNavigation } from './useSectionNavigation'

const LINE_HEIGHT_PX = 16

/** Wheel events here are left entirely to the browser. */
const IGNORED = `form, ${TYPING_SELECTOR}`

function toPixels(event: WheelEvent) {
  if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) return event.deltaY * LINE_HEIGHT_PX
  if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) return event.deltaY * window.innerHeight
  return event.deltaY
}

export function useWheelNavigation(): void {
  const { step } = useSectionNavigation()

  useEffect(() => {
    let total = 0
    let lastEvent = 0
    let used = false // one gesture does at most one thing

    const onWheel = (event: WheelEvent) => {
      if (event.defaultPrevented || event.ctrlKey) return // ctrl + wheel is zoom
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return

      // A gesture lasts until the events pause, including trackpad momentum.
      const now = performance.now()
      if (now - lastEvent > GESTURE_GAP_MS) {
        total = 0
        used = false
      }
      lastEvent = now
      if (event.deltaY === 0) return

      const direction = event.deltaY > 0 ? 1 : -1
      // Forms and scrollable content come first. That gesture will not also change section.
      if (isWithin(event.target, IGNORED) || canScrollFrom(event.target, direction)) {
        used = true
        return
      }

      event.preventDefault()
      if (used) return

      total += toPixels(event)
      if (Math.abs(total) >= WHEEL_THRESHOLD_PX) {
        used = true
        step(total > 0 ? 1 : -1)
      }
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    return () => window.removeEventListener('wheel', onWheel)
  }, [step])
}
