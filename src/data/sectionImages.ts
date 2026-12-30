import aboutImage from '../assets/about.webp'
import homeImage from '../assets/home.webp'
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
 * Only Home and About display a portrait.
 */
export const SECTION_IMAGES: Partial<Record<SectionId, SectionImage>> = {
  home: {
    src: homeImage,
    alt: 'Eshana H Bandara portrait',
    frame: 'h-72 w-48 sm:h-96 sm:w-64 lg:h-[min(37rem,calc(100dvh-8.5rem))] lg:w-[20.5rem] xl:h-[min(40rem,calc(100dvh-8.5rem))] xl:w-[22.5rem]',
    focus: 0.35,
  },
  about: {
    src: aboutImage,
    alt: 'Eshana H Bandara portrait',
    frame: 'h-72 w-48 sm:h-88 sm:w-60 lg:h-[min(40rem,calc(100dvh-9rem))] lg:w-[25rem]',
    focus: 0.2,
  },
}
