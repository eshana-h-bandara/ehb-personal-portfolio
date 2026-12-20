import { motion, useIsPresent } from 'framer-motion'
import { ArrowRight, Download, Mail, MapPin, Phone } from 'lucide-react'
import { Button, LinkButton } from '../components/common/Button'
import { SocialButtons } from '../components/common/SocialButtons'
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
      className="no-scrollbar flex h-full w-full touch-pan-y touch-pinch-zoom overflow-y-auto overscroll-contain px-6 pt-20 pb-24 sm:px-10 lg:overflow-hidden lg:px-16 lg:pt-20 lg:pb-8"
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

        {/* Bottom contact & social strip (no dividing line) */}
        <MorphText
          order={3}
          className="flex flex-col items-center justify-between gap-4 sm:flex-row"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted sm:justify-start">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-accent"
            >
              <span className="flex size-7 items-center justify-center rounded-full border border-(--glass-border) bg-accent-soft text-accent">
                <Mail aria-hidden className="size-3.5" />
              </span>
              <span>{PROFILE.email}</span>
            </a>

            <a
              href={`tel:${PROFILE.phone}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-accent"
            >
              <span className="flex size-7 items-center justify-center rounded-full border border-(--glass-border) bg-accent-soft text-accent">
                <Phone aria-hidden className="size-3.5" />
              </span>
              <span>{PROFILE.phone}</span>
            </a>

            <span className="inline-flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-full border border-(--glass-border) bg-accent-soft text-accent">
                <MapPin aria-hidden className="size-3.5" />
              </span>
              <span>{PROFILE.location}</span>
            </span>
          </div>

          <SocialButtons />
        </MorphText>
      </div>
    </motion.section>
  )
}
