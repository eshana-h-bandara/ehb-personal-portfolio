import { motion, useIsPresent } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { Button, LinkButton } from '../components/common/Button'
import { MorphHeading } from '../components/transitions/MorphHeading'
import { MorphText } from '../components/transitions/MorphText'
import { MorphWords } from '../components/transitions/MorphWords'
import { SharedImage } from '../components/transitions/SharedImage'
import { HOME_DATA } from '../data/portfolioData'
import { PROFILE } from '../data/profile'
import { SECTION_IMAGES } from '../data/sectionImages'
import { SECTIONS } from '../data/sections'
import { useSectionNavigation } from '../hooks/useSectionNavigation'
import type { SectionId } from '../types/portfolio'

export function HomePage() {
  const { goTo } = useSectionNavigation()
  const isPresent = useIsPresent()
  const image = SECTION_IMAGES.home
  const open = (id: SectionId) => goTo(SECTIONS.findIndex((item) => item.id === id))

  return (
    <motion.section
      layoutScroll
      id={isPresent ? 'home' : undefined}
      aria-labelledby={isPresent ? 'home-title' : undefined}
      data-section-scroller
      data-active={isPresent}
      className="no-scrollbar flex h-full w-full touch-pan-y touch-pinch-zoom overflow-y-auto overscroll-contain px-6 pt-24 pb-24 sm:px-10 sm:pt-28 lg:px-16 lg:pt-28 lg:pb-8"
    >
      <div className="m-auto flex w-full max-w-6xl flex-col justify-between gap-8 lg:gap-10">
        {/* Main 2-column hero: Left copy & CTAs, Right frameless portrait */}
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:justify-between lg:gap-12">
          <div className="min-w-0 flex-1 text-center [--heading-justify:center] lg:text-left lg:[--heading-justify:flex-start]">
            <MorphText order={0}>
              <p className="mb-2.5 text-xs font-semibold tracking-[0.28em] text-accent uppercase">
                {PROFILE.role}
              </p>
            </MorphText>

            <MorphHeading id={isPresent ? 'home-title' : undefined} text={PROFILE.name} />

            <p className="mx-auto mt-4 max-w-prose text-sm leading-relaxed text-muted sm:text-base lg:mx-0">
              <MorphWords text={HOME_DATA.intro} />
            </p>

            <MorphText
              order={2}
              className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            >
              <Button onClick={() => open('projects')}>
                View Projects
                <ArrowRight aria-hidden className="size-4" />
              </Button>

              <LinkButton
                variant="secondary"
                href={PROFILE.cvUrl}
                download="Eshana-H-Bandara-CV.pdf"
              >
                <Download aria-hidden className="size-4" />
                Download CV
              </LinkButton>
            </MorphText>
          </div>

          {image && <SharedImage image={image} hideOnMobileAndTablet />}
        </div>
      </div>
    </motion.section>
  )
}
