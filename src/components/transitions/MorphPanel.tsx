import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'
import {
  TEXT_ENTER_DELAY,
  TEXT_STAGGER,
  TRANSITION_EASE,
} from '../../data/motion'

export interface MorphPanelProps {
  /** Panels with the same index in two sections reshape into each other. */
  index: number
  className?: string
  children: ReactNode
}

export function MorphPanel({ index, className = '', children }: MorphPanelProps) {
  const reducedMotion = useReducedMotion()

  const hidden = reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.97 }
  const shown = { opacity: 1, y: 0, scale: 1 }

  const variants: Variants = {
    enter: hidden,
    center: {
      ...shown,
      transition: reducedMotion
        ? { duration: 0 }
        : {
            duration: 0.4,
            delay: Math.min(0.28, TEXT_ENTER_DELAY * 0.5 + index * TEXT_STAGGER),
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
