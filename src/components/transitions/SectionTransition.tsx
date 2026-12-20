import { AnimatePresence, motion, useIsPresent, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'
import { TRANSITION_SECONDS } from '../../data/motion'
import type { Direction } from '../../types/portfolio'

/*
 * The section itself never moves. This layer only tells the content inside
 * when to arrive and leave, and keeps the old section mounted long enough for
 * the shared image to travel. (zIndex is animated purely to hold that time.)
 */
const layer: Variants = {
  enter: { zIndex: 1 },
  center: { zIndex: 1 },
  exit: { zIndex: 0, transition: { duration: TRANSITION_SECONDS } },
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
  return (
    <AnimatePresence custom={direction}>
      <Layer key={transitionKey} direction={direction}>
        {children}
      </Layer>
    </AnimatePresence>
  )
}
