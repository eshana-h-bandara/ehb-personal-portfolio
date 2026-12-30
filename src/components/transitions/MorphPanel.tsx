import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'
import { TRANSITION_EASE } from '../../data/motion'
import { useIsMobile } from '../../hooks/useIsMobile'

export interface MorphPanelProps {
  /** Panels with the same index in two sections reshape into each other. */
  index: number
  className?: string
  children: ReactNode
}

export function MorphPanel({ index, className = '', children }: MorphPanelProps) {
  const reducedMotion = useReducedMotion()
  const isMobile = useIsMobile()
  const staticReveal = Boolean(reducedMotion || isMobile)

  const hidden = staticReveal ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 18, scale: 0.97 }
  const shown = { opacity: 1, y: 0, scale: 1 }

  const variants: Variants = {
    enter: hidden,
    center: {
      ...shown,
      transition: staticReveal
        ? { duration: 0 }
        : {
            duration: 0.32,
            delay: Math.min(0.16, 0.04 + index * 0.04),
            ease: TRANSITION_EASE,
          },
    },
  }

  return (
    <motion.div
      variants={variants}
      style={{ borderRadius: 16 }}
      className={`glass glass-hover motion-safe:hover:-translate-y-1 ${className}`}
    >
      <div className="p-5 sm:p-6">
        {children}
      </div>
    </motion.div>
  )
}
