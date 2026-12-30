import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import homeImage from '../../assets/home.webp'
import { PROFILE } from '../../data/profile'

export interface LoadingScreenProps {
  onComplete: () => void
}

function preloadHeroImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image()
    const finish = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(resolve, resolve)
      } else {
        resolve()
      }
    }
    img.onload = finish
    img.onerror = () => resolve()
    img.src = src
    if (img.complete) finish()
  })
}

/**
 * Lightweight loading screen that waits only for the initial visible hero image
 * (on desktop viewports) with a tight timeout cap so the portfolio opens immediately.
 */
export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const reducedMotion = useReducedMotion()
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    let cancelled = false
    const isDesktop = !window.matchMedia('(max-width: 1023px)').matches
    const heroReady = isDesktop ? preloadHeroImage(homeImage) : Promise.resolve()
    const maxWait = new Promise<void>((resolve) => window.setTimeout(resolve, 1200))

    Promise.race([heroReady, maxWait]).then(() => {
      if (cancelled) return
      setExiting(true)
      window.setTimeout(() => {
        if (!cancelled) onComplete()
      }, reducedMotion ? 60 : 180)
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
      transition={{ duration: reducedMotion ? 0.06 : 0.18, ease: [0.65, 0, 0.2, 1] }}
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
