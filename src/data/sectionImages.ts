import aboutImage from '../assets/about.png'
import homeImage from '../assets/home.png'
import skillsImage from '../assets/skills.png'
import type { SectionId } from '../types/portfolio'

export interface SectionImage {
  src: string
  alt: string
  /** Size classes of the portrait on this section (2:3 aspect ratio). */
  frame: string
  /** Which vertical part stays in view: 0 top, 0.5 center, 1 bottom. */
  focus: number
}

/**
 * Only these three sections have an image. Every file is 2:3 (width:height)
 * so the morph between them never stretches or clips awkwardly.
 */
export const SECTION_IMAGES: Partial<Record<SectionId, SectionImage>> = {
  home: {
    src: homeImage,
    alt: 'Eshana H Bandara portrait',
    frame: 'h-72 w-48 sm:h-96 sm:w-64 lg:h-[40rem] lg:w-90',
    focus: 0.35,
  },
  about: {
    src: aboutImage,
    alt: 'Eshana H Bandara portrait',
    frame: 'h-72 w-48 sm:h-88 sm:w-60 lg:h-[45rem] lg:w-[27rem]',
    focus: 0.2,
  },
  skills: {
    src: skillsImage,
    alt: 'Eshana H Bandara portrait',
    frame: 'h-72 w-48 sm:h-88 sm:w-60 lg:h-[40rem] lg:w-[21.5rem]',
    focus: 0.18,
  },
}
