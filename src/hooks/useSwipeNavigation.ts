import { useEffect } from 'react'
import { SWIPE_THRESHOLD_PX } from '../data/motion'
import { canScrollFrom, isWithin, TYPING_SELECTOR } from './scrollBoundary'
import { useSectionNavigation } from './useSectionNavigation'

/** A swipe that starts on a control belongs to that control. */
const IGNORED = `a, button, label, form, ${TYPING_SELECTOR}`

interface TouchOrigin {
  x: number
  y: number
  couldScrollDown: boolean
  couldScrollUp: boolean
}

/** Swipe up for the next section, down for the previous one. */
export function useSwipeNavigation(): void {
  const { step } = useSectionNavigation()

  useEffect(() => {
    let origin: TouchOrigin | null = null

    const reset = () => {
      origin = null
    }

    const onStart = (event: TouchEvent) => {
      const zoomed = (window.visualViewport?.scale ?? 1) > 1.01
      // Multi-finger gestures and panning a zoomed page belong to the browser.
      if (event.touches.length !== 1 || zoomed || isWithin(event.target, IGNORED)) {
        reset()
        return
      }
      origin = {
        x: event.touches[0].clientX,
        y: event.touches[0].clientY,
        // Recorded now: a swipe that scrolls to the edge must not also change section.
        couldScrollDown: canScrollFrom(event.target, 1),
        couldScrollUp: canScrollFrom(event.target, -1),
      }
    }

    const onEnd = (event: TouchEvent) => {
      const start = origin
      reset()
      if (!start) return

      const dx = start.x - event.changedTouches[0].clientX
      const dy = start.y - event.changedTouches[0].clientY
      if (Math.abs(dy) < SWIPE_THRESHOLD_PX || Math.abs(dy) <= Math.abs(dx)) return

      const direction = dy > 0 ? 1 : -1
      if (direction === 1 ? start.couldScrollDown : start.couldScrollUp) return
      step(direction)
    }

    window.addEventListener('touchstart', onStart, { passive: true })
    window.addEventListener('touchend', onEnd, { passive: true })
    window.addEventListener('touchcancel', reset, { passive: true })
    return () => {
      window.removeEventListener('touchstart', onStart)
      window.removeEventListener('touchend', onEnd)
      window.removeEventListener('touchcancel', reset)
    }
  }, [step])
}
