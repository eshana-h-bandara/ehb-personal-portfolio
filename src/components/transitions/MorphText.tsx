import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'
import {
  TEXT_ENTER_DELAY,
  TEXT_ENTER_SECONDS,
  TEXT_EXIT_SECONDS,
  TEXT_STAGGER,
  TRANSITION_EASE,
} from '../../data/motion'
import { useIsMobile } from '../../hooks/useIsMobile'
import { useSectionNavigation } from '../../hooks/useSectionNavigation'

export interface MorphTextProps {
  /** Position in the sequence: 0 arrives first. */
  order: number
  className?: string
  children: ReactNode
}

/** For labels and button rows: unveiled from the middle, with letter spacing settling. */
export function MorphText({ order, className, children }: MorphTextProps) {
  const { direction } = useSectionNavigation()
  const reducedMotion = useReducedMotion()
  const isMobile = useIsMobile()
  const light = reducedMotion || isMobile

  const away = (y: number) =>
    reducedMotion
      ? { opacity: 0 }
      : isMobile
        ? { opacity: 0, y }
        : { opacity: 0, y, filter: 'blur(10px)', letterSpacing: '0.12em' }

  const variants: Variants = {
    enter: away(direction * 22),
    center: {
      opacity: 1,
      y: 0,
      ...(light ? {} : { filter: 'blur(0px)', letterSpacing: '0em' }),
      transition: {
        duration: TEXT_ENTER_SECONDS,
        delay: TEXT_ENTER_DELAY + order * TEXT_STAGGER,
        ease: TRANSITION_EASE,
      },
      ...(light ? {} : { transitionEnd: { filter: 'none' } }),
    },
    exit: { ...away(direction * -18), transition: { duration: TEXT_EXIT_SECONDS } },
  }

  return (
    <motion.div className={className} variants={variants}>
      {children}
    </motion.div>
  )
}
