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

  const hidden = reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }
  const shown = { opacity: 1, y: 0, scale: 1 }

  const variants: Variants = {
    enter: hidden,
    center: {
      ...shown,
      transition: {
        duration: 0.45,
        delay: TEXT_ENTER_DELAY + index * TEXT_STAGGER,
        ease: TRANSITION_EASE,
      },
    },
    exit: {
      ...hidden,
      transition: { duration: 0.25, ease: TRANSITION_EASE },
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
