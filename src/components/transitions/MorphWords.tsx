import { motion, useReducedMotion, type Variants } from 'framer-motion'
import {
  TEXT_ENTER_DELAY,
  TEXT_ENTER_SECONDS,
  TRANSITION_EASE,
  WORD_STAGGER,
} from '../../data/motion'
import { useIsMobile } from '../../hooks/useIsMobile'

export interface MorphWordsProps {
  text: string
  /** Seconds to wait after the usual text delay. */
  delay?: number
}

/** Body text that condenses word by word when scrolling into view. */
export function MorphWords({ text, delay = 0 }: MorphWordsProps) {
  const reducedMotion = useReducedMotion()
  const isMobile = useIsMobile()

  if (isMobile) {
    const mobileVariants: Variants = {
      enter: reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 },
      center: {
        opacity: 1,
        y: 0,
        transition: reducedMotion
          ? { duration: 0 }
          : {
              duration: TEXT_ENTER_SECONDS,
              delay: TEXT_ENTER_DELAY * 0.5 + delay,
              ease: TRANSITION_EASE,
            },
      },
    }

    return (
      <motion.span variants={mobileVariants} className="block">
        {text}
      </motion.span>
    )
  }

  const variants = (index: number): Variants => {
    const away = reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }
    return {
      enter: away,
      center: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
          duration: TEXT_ENTER_SECONDS,
          delay: TEXT_ENTER_DELAY + delay + index * WORD_STAGGER,
          ease: TRANSITION_EASE,
        },
      },
    }
  }

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(' ').map((word, index) => (
          <span key={index}>
            <motion.span variants={variants(index)} className="inline-block">
              {word}
            </motion.span>{' '}
          </span>
        ))}
      </span>
    </>
  )
}
