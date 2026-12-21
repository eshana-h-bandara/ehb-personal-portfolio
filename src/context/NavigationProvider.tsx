import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { TRANSITION_LOCK_MS } from '../data/motion'
import { SECTIONS } from '../data/sections'
import { useIsMobile } from '../hooks/useIsMobile'
import type { Direction } from '../types/portfolio'
import { NavigationContext } from './navigationContext'

interface Position {
  index: number
  /** The section we came from, or null on first load. */
  previous: number | null
  direction: Direction
}

function isValidIndex(index: number) {
  return Number.isInteger(index) && index >= 0 && index < SECTIONS.length
}

export function NavigationProvider({ children }: { children: ReactNode }) {
  const isMobile = useIsMobile()
  const [{ index, previous, direction }, setPosition] = useState<Position>({
    index: 0,
    previous: null,
    direction: 1,
  })
  // Refs update immediately, so two events in the same frame cannot both move.
  const indexRef = useRef(0)
  const lockedUntil = useRef(0)

  const pending = useRef<number | undefined>(undefined)

  const show = useCallback(
    (target: number) => {
      const current = indexRef.current
      if (target === current) return
      indexRef.current = target
      lockedUntil.current = performance.now() + (isMobile ? 80 : TRANSITION_LOCK_MS)
      setPosition({ index: target, previous: current, direction: target > current ? 1 : -1 })
    },
    [isMobile],
  )

  // A click during a transition waits for it to finish. Only the latest one counts.
  const goTo = useCallback(
    (target: number) => {
      if (!isValidIndex(target)) return
      window.clearTimeout(pending.current)
      const wait = lockedUntil.current - performance.now()
      if (wait <= 0) show(target)
      else pending.current = window.setTimeout(() => show(target), wait)
    },
    [show],
  )

  const step = useCallback(
    (amount: Direction) => {
      if (performance.now() >= lockedUntil.current) goTo(indexRef.current + amount)
    },
    [goTo],
  )

  useEffect(() => () => window.clearTimeout(pending.current), [])

  const value = useMemo(
    () => ({
      sections: SECTIONS,
      activeIndex: index,
      activeSection: SECTIONS[index],
      previousSection: previous === null ? null : SECTIONS[previous],
      direction,
      goTo,
      step,
    }),
    [index, previous, direction, goTo, step],
  )

  return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>
}
