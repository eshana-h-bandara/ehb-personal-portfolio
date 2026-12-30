import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Lock } from 'lucide-react'
import { useState } from 'react'
import { AmbientBackground } from '../components/common/AmbientBackground'
import { Button } from '../components/common/Button'
import { ThemePreviewCard } from '../components/selection/ThemePreviewCard'
import { PROFILE } from '../data/profile'
import { useTheme } from '../hooks/useTheme'
import { THEME_LIST } from '../themes/theme.config'

export interface PortfolioExperiencePageProps {
  onEnter: () => void
}

export function PortfolioExperiencePage({ onEnter }: PortfolioExperiencePageProps) {
  const { experienceTheme, setExperienceTheme, themeConfig } = useTheme()
  const reducedMotion = useReducedMotion()
  const [unavailableMessage, setUnavailableMessage] = useState<string | null>(null)

  const handleSelectTheme = (themeId: typeof experienceTheme, themeName: string) => {
    if (themeId !== 'ancient') {
      setUnavailableMessage(`${themeName} is not implemented yet. Please use Ancient Cinematic.`)
      return
    }
    setUnavailableMessage(null)
    setExperienceTheme(themeId)
  }

  return (
    <main className="backdrop relative flex h-dvh w-full flex-col overflow-y-auto px-4 py-8 sm:px-8 sm:py-10">
      <AmbientBackground />

      {/* Subtle astronomical circles & perspective grid floor matching the monolith scene */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-45"
      >
        <div
          className="absolute inset-x-0 bottom-0 h-56"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            transform: 'perspective(420px) rotateX(62deg)',
            transformOrigin: 'bottom center',
            maskImage: 'linear-gradient(to top, black 25%, transparent 95%)',
          }}
        />
      </div>

      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 m-auto w-full max-w-4xl"
      >
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.32em] text-accent uppercase">
            {PROFILE.name} · Portfolio Experience
          </p>
          <h1 className="font-display mt-2.5 text-3xl font-bold tracking-tight sm:text-5xl">
            Choose Your Portfolio Experience
          </h1>
          <p className="mx-auto mt-2.5 max-w-xl text-sm text-muted sm:text-base">
            Select a visual experience to explore my portfolio.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 lg:gap-8">
          {THEME_LIST.map((theme) => (
            <ThemePreviewCard
              key={theme.id}
              theme={theme}
              selected={experienceTheme === theme.id}
              onSelect={() => handleSelectTheme(theme.id, theme.name)}
            />
          ))}
        </div>

        {unavailableMessage && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            role="status"
            className="mx-auto mt-5 flex max-w-md items-center justify-center gap-2 rounded-xl border border-[#C5A059]/45 bg-[#1a140d]/90 px-4 py-2.5 text-center text-xs font-medium text-[#F5EEDF]"
          >
            <Lock aria-hidden className="size-3.5 shrink-0 text-[#C5A059]" />
            <span>{unavailableMessage}</span>
          </motion.div>
        )}

        <div className="mt-7 flex flex-col items-center gap-2.5 text-center">
          <Button onClick={onEnter} className="px-8 py-3 text-base">
            Enter Portfolio
            <ArrowRight aria-hidden className="size-4" />
          </Button>
          <p className="text-xs text-muted">
            Selected experience: <span className="font-semibold text-fg">{themeConfig.name}</span> —{' '}
            {themeConfig.description}
          </p>
        </div>
      </motion.div>
    </main>
  )
}
