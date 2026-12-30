import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { useMemo } from 'react'
import {
  LETTER_STAGGER,
  TEXT_ENTER_DELAY,
  TEXT_ENTER_SECONDS,
  TRANSITION_EASE,
} from '../../data/motion'
import { useIsMobile } from '../../hooks/useIsMobile'

/** Splits text into words of letters with sequential morph order. */
function toWords(text: string) {
  const seen: Record<string, number> = {}
  let order = 0
  return text.split(' ').map((word) =>
    Array.from(word, (char) => {
      seen[char] = (seen[char] ?? 0) + 1
      return { char, key: `${char}-${seen[char]}`, order: order++ }
    }),
  )
}

export interface MorphHeadingProps {
  id?: string
  text: string
}

/**
 * Section heading with letter-by-letter morph animation: each character
 * emerges smoothly out of blur, scale, and drift as its section enters view,
 * and stays permanently visible while scrolling up or down.
 */
export function MorphHeading({ id, text }: MorphHeadingProps) {
  const reducedMotion = useReducedMotion()
  const isMobile = useIsMobile()
  const words = useMemo(() => toWords(text), [text])

  if (isMobile) {
    const mobileVariants: Variants = {
      enter: reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 },
      center: {
        opacity: 1,
        y: 0,
        transition: reducedMotion
          ? { duration: 0 }
          : {
              duration: TEXT_ENTER_SECONDS,
              delay: TEXT_ENTER_DELAY * 0.5,
              ease: TRANSITION_EASE,
            },
      },
    }

    return (
      <h1 id={id} className="font-display text-display font-bold">
        <motion.span variants={mobileVariants} className="block">
          {text}
        </motion.span>
      </h1>
    )
  }

  const variantsFor = (order: number): Variants => {
    if (reducedMotion) {
      return {
        enter: { opacity: 1, y: 0, scale: 1, filter: 'none' },
        center: { opacity: 1, y: 0, scale: 1, filter: 'none', transition: { duration: 0 } },
      }
    }

    return {
      enter: { opacity: 0, y: 26, scale: 0.62, filter: 'blur(12px)' },
      center: {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'none',
        transition: {
          duration: TEXT_ENTER_SECONDS,
          delay: TEXT_ENTER_DELAY * 0.6 + order * LETTER_STAGGER,
          ease: TRANSITION_EASE,
        },
      },
    }
  }

  return (
    <h1 id={id} className="font-display text-display font-bold">
      {/* Screen readers get the plain sentence, not separate letters. */}
      <span className="sr-only">{text}</span>
      <span
        aria-hidden
        className="flex flex-wrap [justify-content:var(--heading-justify)] gap-x-[0.25em]"
      >
        {words.map((word, wordIndex) => (
          <span key={wordIndex} className="inline-flex whitespace-nowrap">
            {word.map(({ char, key, order }) => (
              <motion.span
                key={key}
                variants={variantsFor(order)}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </span>
        ))}
      </span>
    </h1>
  )
}
