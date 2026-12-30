import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { SECTIONS } from '../data/sections'
import type { Direction } from '../types/portfolio'
import { NavigationContext } from './navigationContext'

interface Position {
  index: number
  previous: number | null
  direction: Direction
}

function isValidIndex(index: number) {
  return Number.isInteger(index) && index >= 0 && index < SECTIONS.length
}

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [{ index, previous, direction }, setPosition] = useState<Position>({
    index: 0,
    previous: null,
    direction: 1,
  })
  const indexRef = useRef(0)
  const programmaticScrollUntil = useRef(0)

  const commitIndex = useCallback((target: number) => {
    const current = indexRef.current
    if (target === current) return
    indexRef.current = target
    setPosition({ index: target, previous: current, direction: target > current ? 1 : -1 })
  }, [])

  const goTo = useCallback(
    (target: number) => {
      if (!isValidIndex(target)) return
      commitIndex(target)
      programmaticScrollUntil.current = performance.now() + 1400
      const sectionEl = document.getElementById(SECTIONS[target].id)
      if (sectionEl) {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const top = Math.max(0, sectionEl.getBoundingClientRect().top + window.scrollY)
        window.scrollTo({
          top,
          behavior: reducedMotion ? 'auto' : 'smooth',
        })
      }
    },
    [commitIndex],
  )

  const step = useCallback(
    (amount: Direction) => {
      goTo(indexRef.current + amount)
    },
    [goTo],
  )

  // Keep active nav section synced immediately with leading + trailing scroll updates
  useEffect(() => {
    let trailingTimer = 0
    let lastCheckAt = 0

    const updateActiveFromScroll = () => {
      lastCheckAt = performance.now()
      if (performance.now() < programmaticScrollUntil.current) return

      const probeY = window.innerHeight * 0.4
      let bestIndex = indexRef.current
      let bestDist = Number.POSITIVE_INFINITY

      for (let i = 0; i < SECTIONS.length; i++) {
        const el = document.getElementById(SECTIONS[i].id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= probeY && rect.bottom >= probeY) {
          bestIndex = i
          break
        }
        const dist = Math.min(Math.abs(rect.top - probeY), Math.abs(rect.bottom - probeY))
        if (dist < bestDist) {
          bestDist = dist
          bestIndex = i
        }
      }

      commitIndex(bestIndex)
    }

    const onScroll = () => {
      const now = performance.now()
      if (now - lastCheckAt >= 48) {
        updateActiveFromScroll()
      }
      window.clearTimeout(trailingTimer)
      trailingTimer = window.setTimeout(updateActiveFromScroll, 50)
    }

    const onUserInterrupt = () => {
      programmaticScrollUntil.current = 0
    }

    const onScrollEnd = () => {
      programmaticScrollUntil.current = 0
      updateActiveFromScroll()
    }

    updateActiveFromScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('scrollend', onScrollEnd, { passive: true })
    window.addEventListener('wheel', onUserInterrupt, { passive: true })
    window.addEventListener('touchstart', onUserInterrupt, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('scrollend', onScrollEnd)
      window.removeEventListener('wheel', onUserInterrupt)
      window.removeEventListener('touchstart', onUserInterrupt)
      window.clearTimeout(trailingTimer)
    }
  }, [commitIndex])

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
