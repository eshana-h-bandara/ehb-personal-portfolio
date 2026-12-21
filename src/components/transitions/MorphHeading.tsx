import { motion, useReducedMotion, type Variants } from 'framer-motion'
import {
  LETTER_STAGGER,
  TEXT_ENTER_DELAY,
  TEXT_ENTER_SECONDS,
  TEXT_EXIT_SECONDS,
  TRANSITION_EASE,
  TRANSITION_SECONDS,
} from '../../data/motion'
import { headingOf } from '../../data/portfolioData'
import { useCounterpart } from '../../hooks/useCounterpart'
import { useIsMobile } from '../../hooks/useIsMobile'
import { useSectionNavigation } from '../../hooks/useSectionNavigation'

/** Splits text into words of letters. The n-th "e" of one heading pairs with the n-th of the next. */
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
 * A heading that transforms into the next heading. Letters both headings share
 * fly to their new places; the others dissolve or form out of blur.
 */
export function MorphHeading({ id, text }: MorphHeadingProps) {
  const counterpart = useCounterpart()
  const { direction } = useSectionNavigation()
  const reducedMotion = useReducedMotion()
  const isMobile = useIsMobile()

  if (isMobile) {
    const mobileVariants: Variants = {
      enter: reducedMotion ? { opacity: 0 } : { opacity: 0, y: direction * 18 },
      center: {
        opacity: 1,
        y: 0,
        transition: {
          duration: TEXT_ENTER_SECONDS,
          delay: TEXT_ENTER_DELAY,
          ease: TRANSITION_EASE,
        },
      },
      exit: {
        ...(reducedMotion ? { opacity: 0 } : { opacity: 0, y: direction * -14 }),
        transition: { duration: TEXT_EXIT_SECONDS },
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

  const otherKeys = new Set(
    counterpart ? toWords(headingOf(counterpart)).flat().map((letter) => letter.key) : [],
  )

  const variantsFor = (shared: boolean, order: number): Variants => {
    if (shared && !reducedMotion) {
      return { enter: { opacity: 1 }, center: { opacity: 1 }, exit: { opacity: 1 } }
    }
    const away = (y: number, scale: number) =>
      reducedMotion ? { opacity: 0 } : { opacity: 0, y, scale, filter: 'blur(14px)' }
    return {
      enter: away(direction * 36, 0.55),
      center: {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
        transition: {
          duration: TEXT_ENTER_SECONDS,
          delay: TEXT_ENTER_DELAY + order * LETTER_STAGGER,
          ease: TRANSITION_EASE,
        },
      },
      exit: {
        ...away(direction * -30, 1.35),
        transition: { duration: TEXT_EXIT_SECONDS, delay: order * 0.012 },
      },
    }
  }

  return (
    <h1 id={id} className="font-display text-display font-bold">
      {/* Screen readers get the plain sentence, not separate letters. */}
      <span className="sr-only">{text}</span>
      <span aria-hidden className="flex flex-wrap [justify-content:var(--heading-justify)] gap-x-[0.25em]">
        {toWords(text).map((word, wordIndex) => (
          <span key={wordIndex} className="inline-flex whitespace-nowrap">
            {word.map(({ char, key, order }) => (
              <motion.span
                key={key}
                layoutId={reducedMotion ? undefined : `letter-${key}`}
                variants={variantsFor(otherKeys.has(key), order)}
                transition={{
                  layout: { duration: TRANSITION_SECONDS * 0.9, ease: TRANSITION_EASE },
                }}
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
