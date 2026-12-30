import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'
import {
  TEXT_ENTER_DELAY,
  TEXT_ENTER_SECONDS,
  TEXT_STAGGER,
  TRANSITION_EASE,
} from '../../data/motion'
import { useIsMobile } from '../../hooks/useIsMobile'

export interface MorphTextProps {
  /** Position in the sequence: 0 arrives first. */
  order: number
  className?: string
  children: ReactNode
}

/** For labels and button rows: unveiled from the middle, with letter spacing settling. */
export function MorphText({ order, className, children }: MorphTextProps) {
  const reducedMotion = useReducedMotion()
  const isMobile = useIsMobile()

  const away = reducedMotion
    ? { opacity: 1 }
    : isMobile
      ? { opacity: 0, y: 14 }
      : { opacity: 0, y: 18, filter: 'blur(8px)', letterSpacing: '0.08em' }

  const variants: Variants = {
    enter: away,
    center: {
      opacity: 1,
      y: 0,
      filter: 'none',
      letterSpacing: '0em',
      transition: reducedMotion
        ? { duration: 0 }
        : {
            duration: TEXT_ENTER_SECONDS,
            delay: TEXT_ENTER_DELAY * 0.5 + order * TEXT_STAGGER,
            ease: TRANSITION_EASE,
          },
    },
  }

  return (
    <motion.div className={className} variants={variants}>
      {children}
    </motion.div>
  )
}
