import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'
import {
  TEXT_ENTER_DELAY,
  TEXT_STAGGER,
  TRANSITION_EASE,
  TRANSITION_SECONDS,
} from '../../data/motion'
import { SECTION_CARD_COUNTS } from '../../data/portfolioData'
import { useCounterpart } from '../../hooks/useCounterpart'

export interface MorphPanelProps {
  /** Panels with the same index in two sections reshape into each other. */
  index: number
  className?: string
  children: ReactNode
}

export function MorphPanel({ index, className = '', children }: MorphPanelProps) {
  const counterpart = useCounterpart()
  const reducedMotion = useReducedMotion()
  const shared =
    !reducedMotion && counterpart !== null && index < SECTION_CARD_COUNTS[counterpart.id]

  const hidden = reducedMotion ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.88 }
  const shown = { opacity: 1, y: 0, scale: 1 }

  const variants: Variants = {
    enter: shared ? shown : hidden,
    center: {
      ...shown,
      transition: {
        duration: 0.6,
        delay: shared ? 0 : TEXT_ENTER_DELAY + index * TEXT_STAGGER,
        ease: TRANSITION_EASE,
      },
    },
    exit: shared ? shown : { ...hidden, transition: { duration: 0.4 } },
  }

  return (
    <motion.div
      layoutId={reducedMotion ? undefined : `panel-${index}`}
      variants={variants}
      transition={{ layout: { duration: TRANSITION_SECONDS, ease: TRANSITION_EASE } }}
      style={{ borderRadius: 16 }}
      className={`glass glass-hover motion-safe:hover:-translate-y-1 ${className}`}
    >
      {/* Keeps the text from stretching while the panel changes size. */}
      <motion.div layout="position" className="p-5 sm:p-6">
        {children}
      </motion.div>
    </motion.div>
  )
}
