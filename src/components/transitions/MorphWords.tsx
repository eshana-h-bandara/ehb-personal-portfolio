import { motion, useReducedMotion, type Variants } from 'framer-motion'
import {
  TEXT_ENTER_DELAY,
  TEXT_ENTER_SECONDS,
  TEXT_EXIT_SECONDS,
  TRANSITION_EASE,
  WORD_STAGGER,
} from '../../data/motion'
import { useIsMobile } from '../../hooks/useIsMobile'
import { useSectionNavigation } from '../../hooks/useSectionNavigation'

export interface MorphWordsProps {
  text: string
  /** Seconds to wait after the usual text delay. */
  delay?: number
}

/** Body text that condenses word by word and evaporates the same way. */
export function MorphWords({ text, delay = 0 }: MorphWordsProps) {
  const { direction } = useSectionNavigation()
  const reducedMotion = useReducedMotion()
  const isMobile = useIsMobile()

  if (isMobile) {
    const mobileVariants: Variants = {
      enter: reducedMotion ? { opacity: 0 } : { opacity: 0, y: direction * 12 },
      center: {
        opacity: 1,
        y: 0,
        transition: {
          duration: TEXT_ENTER_SECONDS,
          delay: TEXT_ENTER_DELAY + delay,
          ease: TRANSITION_EASE,
        },
      },
      exit: {
        ...(reducedMotion ? { opacity: 0 } : { opacity: 0, y: direction * -10 }),
        transition: { duration: TEXT_EXIT_SECONDS },
      },
    }

    return (
      <motion.span variants={mobileVariants} className="block">
        {text}
      </motion.span>
    )
  }

  const variants = (index: number): Variants => {
    const away = (y: number) =>
      reducedMotion ? { opacity: 0 } : { opacity: 0, y, scale: 0.96 }
    return {
      enter: away(direction * 14),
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
      exit: {
        ...away(direction * -12),
        transition: { duration: TEXT_EXIT_SECONDS, delay: index * 0.006 },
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
