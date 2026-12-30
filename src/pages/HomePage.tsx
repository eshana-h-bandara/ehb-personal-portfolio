import { motion, useIsPresent } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { Button, LinkButton } from '../components/common/Button'
import { DustTypewriter } from '../components/home/DustTypewriter'
import { HomeHeroTitle } from '../components/home/HomeHeroTitle'
import { MorphText } from '../components/transitions/MorphText'
import { SharedImage } from '../components/transitions/SharedImage'
import { HOME_DATA } from '../data/portfolioData'
import { PROFILE } from '../data/profile'
import { SECTION_IMAGES } from '../data/sectionImages'
import { SECTIONS } from '../data/sections'
import { useSectionNavigation } from '../hooks/useSectionNavigation'
import type { SectionId } from '../types/portfolio'

export interface HomePageProps {
  /** True right after LoadingScreen formed the hero name so all other elements appear after it. */
  formedByLoader?: boolean
  /** True while LoadingScreen still holds the solid foreground name during backdrop fade-out. */
  loaderActive?: boolean
  /** False while LoadingScreen is still forming the name; flips true as soon as the name is formed. */
  revealOtherElements?: boolean
}

export function HomePage({
  formedByLoader = false,
  loaderActive = false,
  revealOtherElements = true,
}: HomePageProps) {
  const { goTo } = useSectionNavigation()
  const isPresent = useIsPresent()
  const image = SECTION_IMAGES.home
  const open = (id: SectionId) => goTo(SECTIONS.findIndex((item) => item.id === id))

  return (
    <motion.section
      id={isPresent ? 'home' : undefined}
      aria-labelledby={isPresent ? 'home-title' : undefined}
      initial="enter"
      animate={revealOtherElements ? 'center' : 'enter'}
      className="flex min-h-dvh w-full items-center px-6 pt-24 pb-16 sm:px-10 sm:pt-28 lg:px-16 lg:pt-28 lg:pb-12"
    >
      <div className="m-auto flex w-full max-w-5xl flex-col justify-between gap-6 lg:gap-8">
        {/* Main 2-column hero: Name stays solid from loader, then role, portrait, typing intro & buttons appear */}
        <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-4">
          <div className="min-w-0 flex-1 text-center [--heading-justify:center] lg:pt-20 xl:pt-24 lg:text-left lg:[--heading-justify:flex-start]">
            <MorphText order={0}>
              <p className="mb-2 text-xs font-semibold tracking-[0.28em] text-accent uppercase">
                {PROFILE.role}
              </p>
            </MorphText>

            <HomeHeroTitle
              id={isPresent ? 'home-title' : undefined}
              firstLine="Eshana H"
              secondLine="Bandara"
              skipEntrance={formedByLoader}
              hiddenWhileLoading={loaderActive}
            />

            {revealOtherElements ? (
              <DustTypewriter
                sentences={HOME_DATA.rotatingIntros}
                startDelayMs={formedByLoader ? 220 : 480}
                className="mx-auto mt-3.5 max-w-prose lg:mx-0"
              />
            ) : (
              <div
                aria-hidden
                className="invisible mx-auto mt-3.5 min-h-[4.75rem] max-w-prose sm:min-h-[5rem] lg:mx-0"
              />
            )}

            <MorphText
              order={2}
              className="mt-5 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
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

          {image && (
            <SharedImage
              image={image}
              hideOnMobileAndTablet
              priority
              enterDelay={formedByLoader ? 0.1 : 0.22}
            />
          )}
        </div>
      </div>
    </motion.section>
  )
}
