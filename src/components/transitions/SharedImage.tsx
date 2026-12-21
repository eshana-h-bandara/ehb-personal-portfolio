
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { TRANSITION_EASE, TRANSITION_SECONDS } from '../../data/motion'
import { SECTION_IMAGES, type SectionImage } from '../../data/sectionImages'
import { useCounterpart } from '../../hooks/useCounterpart'
import { useIsMobile } from '../../hooks/useIsMobile'
import { useTheme } from '../../hooks/useTheme'

const travel = { duration: TRANSITION_SECONDS, ease: TRANSITION_EASE }

export interface SharedImageProps {
  image: SectionImage
  /** Hides the portrait on mobile and tablet (< 1024px) while keeping it on desktop. */
  hideOnMobileAndTablet?: boolean
}

/**
 * The portrait that travels between Home, About and Skills.
 * The complete image resizes with its container without cropping.
 */
export function SharedImage({ image, hideOnMobileAndTablet = false }: SharedImageProps) {
  const counterpart = useCounterpart()
  const reducedMotion = useReducedMotion()
  const isMobile = useIsMobile()
  const { experienceTheme } = useTheme()

  if (hideOnMobileAndTablet && isMobile) {
    return null
  }

  const morphs = counterpart !== null && counterpart.id in SECTION_IMAGES

  const hidden =
    reducedMotion || isMobile
      ? { opacity: 0 }
      : { opacity: 0, scale: 0.9, filter: 'blur(16px) sepia(0.8)' }

  const shown =
    reducedMotion || isMobile
      ? { opacity: 1 }
      : { opacity: 1, scale: 1, filter: 'blur(0px) sepia(0)' }

  const variants: Variants = {
    enter: morphs ? shown : hidden,
    center: { ...shown, transition: travel },
    exit: morphs ? shown : {
      ...hidden,
      transition: { duration: TRANSITION_SECONDS * 0.6 },
    },
  }

  return (
    <motion.div
      layoutId="section-image"
      variants={variants}
      transition={{ layout: travel, opacity: travel }}
      style={{
        maskImage:
          'radial-gradient(ellipse 76% 80% at 50% 45%, black 52%, transparent 98%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 76% 80% at 50% 45%, black 52%, transparent 98%)',
      }}
      className={`relative mx-auto shrink-0 lg:mx-0 ${
        hideOnMobileAndTablet ? 'hidden lg:block' : ''
      } ${image.frame}`}
    >
      <motion.img
        layoutId="section-image-picture"
        transition={{ layout: travel, opacity: travel }}
        src={image.src}
        alt={image.alt}
        decoding="async"
        draggable={false}
        className={`block h-full w-full object-contain transition-[filter] duration-500 ${
          experienceTheme === 'ancient'
            ? 'sepia-[0.18] contrast-[1.08] brightness-95'
            : 'saturate-[0.95] contrast-[1.06] brightness-95'
        }`}
      />

      {/* Soft bottom fade, restricted to the image dimensions */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-bg to-transparent"
      />
    </motion.div>
  )
}
