import { motion, useIsPresent } from 'framer-motion'
import type { ReactNode } from 'react'
import type { SectionId } from '../../types/portfolio'
import { MorphHeading } from '../transitions/MorphHeading'
import { MorphText } from '../transitions/MorphText'

export interface SectionShellProps {
  id: SectionId
  title: string
  /** Small line above the heading. */
  eyebrow?: string
  /** Portrait image paired with this section. */
  media?: ReactNode
  /** Which side the media takes on wide screens. On small screens it is on top. */
  mediaPosition?: 'left' | 'right'
  /** Kept for API compatibility across sections. */
  allowScroll?: boolean
  children?: ReactNode
}

/**
 * Full-width section band used on the scrolling portfolio page.
 * Animates elements in smoothly once scrolled into view.
 */
export function SectionShell({
  id,
  title,
  eyebrow,
  media,
  mediaPosition = 'right',
  children,
}: SectionShellProps) {
  const isPresent = useIsPresent()
  const headingId = `${id}-title`
  const direction = mediaPosition === 'left' ? 'lg:flex-row' : 'lg:flex-row-reverse'

  return (
    <motion.section
      id={isPresent ? id : undefined}
      aria-labelledby={isPresent ? headingId : undefined}
      initial="enter"
      whileInView="center"
      viewport={{ once: true, amount: 'some' }}
      className="flex min-h-[82dvh] w-full scroll-mt-2 items-center px-6 py-16 sm:px-10 sm:py-20 lg:min-h-dvh lg:px-16 lg:py-20"
    >
      <div
        className={`mx-auto my-auto flex w-full max-w-6xl flex-col gap-5 lg:gap-12 ${
          media
            ? `${direction} text-center [--heading-justify:center] lg:items-center lg:text-left lg:[--heading-justify:flex-start]`
            : 'text-center [--heading-justify:center]'
        }`}
      >
        {media}
        <div className="min-w-0 flex-1">
          {eyebrow && (
            <MorphText order={0}>
              <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-accent uppercase">
                {eyebrow}
              </p>
            </MorphText>
          )}
          <MorphHeading id={isPresent ? headingId : undefined} text={title} />
          {children}
        </div>
      </div>
    </motion.section>
  )
}
