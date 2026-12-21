import { AnimatePresence, motion, useIsPresent, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'
import { useIsMobile } from '../../hooks/useIsMobile'
import type { Direction } from '../../types/portfolio'

/*
 * The section itself never moves. This layer only tells the content inside
 * when to arrive and leave, and keeps the old section mounted long enough for
 * the shared image to travel. (zIndex is animated purely to hold that time.)
 */
const layer: Variants = {
  enter: { opacity: 0, zIndex: 1 },
  center: { opacity: 1, zIndex: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, zIndex: 0, transition: { duration: 0.3 } },
}

function Layer({ children, direction }: { children: ReactNode; direction: Direction }) {
  const isPresent = useIsPresent()

  return (
    <motion.div
      className="absolute inset-0"
      custom={direction}
      variants={layer}
      initial="enter"
      animate="center"
      exit="exit"
      inert={!isPresent} // the outgoing section cannot be clicked or focused
    >
      {children}
    </motion.div>
  )
}

export interface SectionTransitionProps {
  /** Changing this key starts a transition. */
  transitionKey: string
  direction: Direction
  children: ReactNode
}

export function SectionTransition({ transitionKey, direction, children }: SectionTransitionProps) {
  const isMobile = useIsMobile()

  if (isMobile) {
    return <div className="absolute inset-0">{children}</div>
  }

  return (
    <AnimatePresence custom={direction}>
      <Layer key={transitionKey} direction={direction}>
        {children}
      </Layer>
    </AnimatePresence>
  )
}
