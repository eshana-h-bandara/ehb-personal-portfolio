import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import homeImage from '../../assets/home.png'
import aboutImage from '../../assets/about.png'
import skillsImage from '../../assets/skills.png'
import { PROFILE } from '../../data/profile'

export interface LoadingScreenProps {
  onComplete: () => void
}

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => resolve()
    img.onerror = () => resolve()
    img.src = src
    if (img.complete) resolve()
  })
}

/**
 * Full-screen cinematic loading screen that preloads essential assets (fonts +
 * initial portrait images) using real readiness promises without fake percentages.
 */
export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const reducedMotion = useReducedMotion()
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    let cancelled = false
    const minDisplay = new Promise<void>((resolve) =>
      window.setTimeout(resolve, reducedMotion ? 120 : 650),
    )
    const fontsReady = document.fonts ? document.fonts.ready.then(() => undefined) : Promise.resolve()
    const assetsReady = Promise.all([
      preloadImage(homeImage),
      preloadImage(aboutImage),
      preloadImage(skillsImage),
      fontsReady,
      minDisplay,
    ])

    assetsReady.then(() => {
      if (cancelled) return
      setExiting(true)
      window.setTimeout(() => {
        if (!cancelled) onComplete()
      }, reducedMotion ? 80 : 450)
    })

    return () => {
      cancelled = true
    }
  }, [onComplete, reducedMotion])

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: reducedMotion ? 0.08 : 0.45, ease: [0.65, 0, 0.2, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-bg px-6 text-fg"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, var(--glow) 0%, transparent 62%)',
        }}
      />

      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex flex-col items-center text-center"
      >
        <div className="glass relative flex size-24 items-center justify-center rounded-full border border-(--glass-border)">
          {!reducedMotion && (
            <motion.span
              aria-hidden
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-transparent border-t-accent/80"
            />
          )}
          <span className="font-display text-3xl font-bold tracking-wider text-fg">
            {PROFILE.initials}
            <span className="text-accent">.</span>
          </span>
        </div>

        <p className="mt-6 text-xs font-semibold tracking-[0.35em] text-accent uppercase">
          {PROFILE.name}
        </p>
        <p className="mt-2 text-sm text-muted">Preparing portfolio experience</p>
      </motion.div>
    </motion.div>
  )
}
