import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import aboutImage from './assets/about.webp'
import { ancientAmbientAudio, readMusicPreference } from './audio/ancientAmbientAudio'
import { AmbientBackground } from './components/common/AmbientBackground'
import { LoadingScreen } from './components/loading/LoadingScreen'
import { FloatingNav } from './components/navigation/FloatingNav'
import { useIsMobile } from './hooks/useIsMobile'
import { useSectionNavigation } from './hooks/useSectionNavigation'
import { useTheme } from './hooks/useTheme'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { EducationPage } from './pages/EducationPage'
import { ExperiencePage } from './pages/ExperiencePage'
import { HomePage } from './pages/HomePage'
import { ProjectsPage } from './pages/ProjectsPage'
import { SkillsPage } from './pages/SkillsPage'

const PortfolioExperiencePage = lazy(() =>
  import('./pages/PortfolioExperiencePage').then((m) => ({
    default: m.PortfolioExperiencePage,
  })),
)

type AppStage = 'selection' | 'portfolio'

function preloadImageInBackground(src: string) {
  const img = new Image()
  img.decoding = 'async'
  img.src = src
}

function PortfolioView({
  onOpenThemeSelector,
  formedByLoader,
  loaderActive,
  revealOtherElements,
}: {
  onOpenThemeSelector: () => void
  formedByLoader: boolean
  loaderActive: boolean
  revealOtherElements: boolean
}) {
  const { sections, activeIndex, activeSection } = useSectionNavigation()
  const reducedMotion = useReducedMotion()
  const prevSectionRef = useRef(activeSection.id)

  useEffect(() => {
    if (prevSectionRef.current !== activeSection.id) {
      prevSectionRef.current = activeSection.id
      ancientAmbientAudio.playSwitchSound()
    }
  }, [activeSection.id])

  // Warm About portrait image during idle time after initial load.
  useEffect(() => {
    const warmSecondaryImages = () => {
      preloadImageInBackground(aboutImage)
    }

    if (typeof window.requestIdleCallback === 'function') {
      const idleId = window.requestIdleCallback(warmSecondaryImages, { timeout: 1200 })
      return () => window.cancelIdleCallback(idleId)
    }
    const timerId = globalThis.setTimeout(warmSecondaryImages, 250)
    return () => globalThis.clearTimeout(timerId)
  }, [])

  return (
    <div className="relative min-h-dvh w-full">
      {/* Fixed 3D Ancient Horizon background fades in behind the solid hero name once formed */}
      <motion.div
        aria-hidden
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: revealOtherElements ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="backdrop pointer-events-none fixed inset-0 z-0 overflow-hidden overflow-clip"
      >
        <AmbientBackground />
      </motion.div>

      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
        animate={{ opacity: revealOtherElements ? 1 : 0, y: revealOtherElements ? 0 : -12 }}
        transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        <FloatingNav onOpenThemeSelector={onOpenThemeSelector} />
      </motion.div>

      <main className="relative z-10 w-full pb-24 lg:pb-12">
        <HomePage
          formedByLoader={formedByLoader}
          loaderActive={loaderActive}
          revealOtherElements={revealOtherElements}
        />
        <AboutPage />
        <SkillsPage />
        <EducationPage />
        <ProjectsPage />
        <ExperiencePage />
        <ContactPage />
      </main>

      {/* Stays mounted so screen readers hear each section change. */}
      <p role="status" className="sr-only">
        {`${activeSection.title}, section ${activeIndex + 1} of ${sections.length}`}
      </p>
    </div>
  )
}

export function App() {
  const [stage, setStage] = useState<AppStage>('portfolio')
  const [loaderActive, setLoaderActive] = useState(true)
  const [revealOtherElements, setRevealOtherElements] = useState(false)
  const [formedByLoader, setFormedByLoader] = useState(false)
  const { experienceTheme } = useTheme()
  const isMobile = useIsMobile()
  const reducedMotion = useReducedMotion()

  const handleNameFormed = useCallback(() => {
    if (experienceTheme === 'ancient' && readMusicPreference()) {
      ancientAmbientAudio.start()
      window.dispatchEvent(new Event('ehb-music-state'))
    }
    setFormedByLoader(true)
    setRevealOtherElements(true)
  }, [experienceTheme])

  const handleLoaderComplete = useCallback(() => {
    setLoaderActive(false)
  }, [])

  const handleEnterPortfolio = useCallback(() => {
    if (experienceTheme === 'ancient' && readMusicPreference()) {
      ancientAmbientAudio.start()
      window.dispatchEvent(new Event('ehb-music-state'))
    }
    setFormedByLoader(false)
    setLoaderActive(false)
    setRevealOtherElements(true)
    setStage('portfolio')
  }, [experienceTheme])

  const handleOpenThemeSelector = useCallback(() => {
    ancientAmbientAudio.stop()
    window.dispatchEvent(new Event('ehb-music-state'))
    setStage('selection')
  }, [])

  return (
    <MotionConfig reducedMotion={isMobile ? 'always' : 'user'}>
      {stage === 'portfolio' && loaderActive && (
        <MotionConfig reducedMotion="user">
          <LoadingScreen
            onNameFormed={handleNameFormed}
            onComplete={handleLoaderComplete}
          />
        </MotionConfig>
      )}

      <AnimatePresence mode="wait" initial={false}>
        {stage === 'selection' && (
          <motion.div
            key="selection-view"
            initial={isMobile || reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={isMobile || reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: isMobile || reducedMotion ? 0 : 0.25 }}
            className="h-dvh w-full overflow-hidden"
          >
            <Suspense fallback={<div className="h-full w-full" />}>
              <PortfolioExperiencePage onEnter={handleEnterPortfolio} />
            </Suspense>
          </motion.div>
        )}

        {stage === 'portfolio' && (
          <PortfolioView
            onOpenThemeSelector={handleOpenThemeSelector}
            formedByLoader={formedByLoader}
            loaderActive={loaderActive}
            revealOtherElements={revealOtherElements}
          />
        )}
      </AnimatePresence>
    </MotionConfig>
  )
}
