import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ancientAmbientAudio, readMusicPreference } from './audio/ancientAmbientAudio'
import { AmbientBackground } from './components/common/AmbientBackground'
import { LoadingScreen } from './components/loading/LoadingScreen'
import { FloatingNav } from './components/navigation/FloatingNav'
import { SectionTransition } from './components/transitions/SectionTransition'
import { useIsMobile } from './hooks/useIsMobile'
import { useKeyboardNavigation } from './hooks/useKeyboardNavigation'
import { useSectionNavigation } from './hooks/useSectionNavigation'
import { useSwipeNavigation } from './hooks/useSwipeNavigation'
import { useWheelNavigation } from './hooks/useWheelNavigation'
import { useTheme } from './hooks/useTheme'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { EducationPage } from './pages/EducationPage'
import { ExperiencePage } from './pages/ExperiencePage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PortfolioExperiencePage } from './pages/PortfolioExperiencePage'
import { ProjectsPage } from './pages/ProjectsPage'
import { SkillsPage } from './pages/SkillsPage'
import type { SectionId } from './types/portfolio'

type AppStage = 'loading' | 'selection' | 'portfolio'

function renderSectionPage(id: SectionId) {
  switch (id) {
    case 'home':
      return <HomePage />
    case 'about':
      return <AboutPage />
    case 'skills':
      return <SkillsPage />
    case 'education':
      return <EducationPage />
    case 'projects':
      return <ProjectsPage />
    case 'experience':
      return <ExperiencePage />
    case 'contact':
      return <ContactPage />
    default:
      return <NotFoundPage />
  }
}

function PortfolioView({ onOpenThemeSelector }: { onOpenThemeSelector: () => void }) {
  const { sections, activeIndex, activeSection, direction } = useSectionNavigation()
  const reducedMotion = useReducedMotion()
  const prevSectionRef = useRef(activeSection.id)

  useEffect(() => {
    if (prevSectionRef.current !== activeSection.id) {
      prevSectionRef.current = activeSection.id
      ancientAmbientAudio.playSwitchSound()
    }
  }, [activeSection.id])

  // Attach section gesture & keyboard listeners only while exploring the portfolio.
  useWheelNavigation()
  useSwipeNavigation()
  useKeyboardNavigation()

  return (
    <motion.div
      key="portfolio-view"
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="h-full w-full"
    >
      <FloatingNav onOpenThemeSelector={onOpenThemeSelector} />

      <main className="backdrop relative h-dvh w-full overflow-hidden">
        <AmbientBackground />

        <SectionTransition transitionKey={activeSection.id} direction={direction}>
          {renderSectionPage(activeSection.id)}
        </SectionTransition>
      </main>

      {/* Stays mounted so screen readers hear each change. */}
      <p role="status" className="sr-only">
        {`${activeSection.title}, section ${activeIndex + 1} of ${sections.length}`}
      </p>
    </motion.div>
  )
}

export function App() {
  const [stage, setStage] = useState<AppStage>('loading')
  const { experienceTheme } = useTheme()
  const isMobile = useIsMobile()
  const handleLoadingComplete = useCallback(() => {
    if (experienceTheme === 'ancient' && readMusicPreference()) {
      ancientAmbientAudio.start()
      window.dispatchEvent(new Event('ehb-music-state'))
    }
    setStage('portfolio')
  }, [experienceTheme])
  const handleEnterPortfolio = useCallback(() => {
    if (experienceTheme === 'ancient' && readMusicPreference()) {
      ancientAmbientAudio.start()
      window.dispatchEvent(new Event('ehb-music-state'))
    }
    setStage('portfolio')
  }, [experienceTheme])
  const handleOpenThemeSelector = useCallback(() => {
    ancientAmbientAudio.stop()
    window.dispatchEvent(new Event('ehb-music-state'))
    setStage('selection')
  }, [])

  return (
    <MotionConfig reducedMotion={isMobile ? 'always' : 'user'}>
      {stage === 'loading' && <LoadingScreen onComplete={handleLoadingComplete} />}

      <AnimatePresence mode="wait">
        {stage === 'selection' && (
          <motion.div
            key="selection-view"
            initial={isMobile ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={isMobile ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: isMobile ? 0 : 0.35 }}
            className="h-full w-full"
          >
            <PortfolioExperiencePage onEnter={handleEnterPortfolio} />
          </motion.div>
        )}

        {stage === 'portfolio' && <PortfolioView onOpenThemeSelector={handleOpenThemeSelector} />}
      </AnimatePresence>
    </MotionConfig>
  )
}
