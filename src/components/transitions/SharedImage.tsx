import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { TRANSITION_EASE, TRANSITION_SECONDS } from '../../data/motion'
import type { SectionImage } from '../../data/sectionImages'
import { useIsMobile } from '../../hooks/useIsMobile'
import { useTheme } from '../../hooks/useTheme'

const travel = { duration: TRANSITION_SECONDS, ease: TRANSITION_EASE }

export interface SharedImageProps {
  image: SectionImage
  /** Hides the portrait on mobile and tablet (< 1024px) while keeping it on desktop. */
  hideOnMobileAndTablet?: boolean
  /** Prioritizes network fetching for the above-the-fold hero portrait. */
  priority?: boolean
  /** Optional entrance delay (seconds). */
  enterDelay?: number
}

/**
 * Portrait image for Home and About sections.
 * Uses pure alpha masking so the bottom and edges blend transparently into
 * the 3D desert dunes and dust backdrop without any rectangular overlay box.
 */
export function SharedImage({
  image,
  hideOnMobileAndTablet = false,
  priority = false,
  enterDelay = 0,
}: SharedImageProps) {
  const reducedMotion = useReducedMotion()
  const isMobile = useIsMobile()
  const { experienceTheme } = useTheme()

  if (hideOnMobileAndTablet && isMobile) {
    return null
  }

  const hidden =
    reducedMotion || isMobile
      ? { opacity: 1 }
      : { opacity: 0, scale: 0.94, filter: 'blur(10px) sepia(0.4)' }

  const shown = { opacity: 1, scale: 1, filter: 'none' }

  const variants: Variants = {
    enter: hidden,
    center: {
      ...shown,
      transition: reducedMotion
        ? { duration: 0 }
        : { ...travel, delay: enterDelay },
    },
  }

  return (
    <motion.div
      variants={variants}
      style={{
        maskImage:
          'linear-gradient(to top, transparent 2%, black 28%, black 100%), radial-gradient(ellipse 82% 88% at 50% 42%, black 58%, transparent 98%)',
        WebkitMaskImage:
          'linear-gradient(to top, transparent 2%, black 28%, black 100%), radial-gradient(ellipse 82% 88% at 50% 42%, black 58%, transparent 98%)',
        maskComposite: 'intersect',
        WebkitMaskComposite: 'source-in',
      }}
      className={`relative mx-auto shrink-0 lg:mx-0 ${
        hideOnMobileAndTablet ? 'hidden lg:block' : ''
      } ${image.frame}`}
    >
      <img
        src={image.src}
        alt={image.alt}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        draggable={false}
        className={`block h-full w-full object-contain transition-[filter] duration-500 ${
          experienceTheme === 'ancient'
            ? 'sepia-[0.14] contrast-[1.06] brightness-95'
            : 'saturate-[0.95] contrast-[1.06] brightness-95'
        }`}
      />
    </motion.div>
  )
}
