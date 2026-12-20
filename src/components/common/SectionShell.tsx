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
  /** The shared image. Sections without one use a centred text layout. */
  media?: ReactNode
  /** Which side the media takes on wide screens. On small screens it is on top. */
  mediaPosition?: 'left' | 'right'
  /** Only enabled for sections whose content may exceed the viewport (Projects). */
  allowScroll?: boolean
  children?: ReactNode
}

/**
 * Full-screen frame shared by every section. Fits cleanly to the screen by default;
 * allows internal scrolling only when `allowScroll` is enabled.
 */
export function SectionShell({
  id,
  title,
  eyebrow,
  media,
  mediaPosition = 'right',
  allowScroll = false,
  children,
}: SectionShellProps) {
  const isPresent = useIsPresent()
  const headingId = `${id}-title`
  const direction = mediaPosition === 'left' ? 'lg:flex-row' : 'lg:flex-row-reverse'

  return (
    <motion.section
      layoutScroll
      id={isPresent ? id : undefined}
      aria-labelledby={isPresent ? headingId : undefined}
      data-section-scroller
      data-active={isPresent}
      className={`no-scrollbar flex h-full w-full touch-pan-y touch-pinch-zoom overflow-y-auto overscroll-contain px-6 pt-24 pb-24 sm:px-10 sm:pt-28 lg:px-16 lg:pt-28 lg:pb-8 ${
        allowScroll ? 'lg:overflow-y-auto' : 'lg:overflow-hidden'
      }`}
    >
      <div
        className={`my-auto mx-auto -translate-y-6 flex w-full max-w-6xl flex-col gap-5 lg:gap-12 ${          media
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
