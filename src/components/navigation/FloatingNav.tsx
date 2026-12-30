import { LayoutGroup } from 'framer-motion'
import { useIsMobile } from '../../hooks/useIsMobile'
import { useSectionNavigation } from '../../hooks/useSectionNavigation'
import { GlassPanel } from '../common/GlassPanel'
import { MusicToggle } from '../common/MusicToggle'
import { ThemeToggle } from '../theme/ThemeToggle'
import { NavItem, type NavItemProps } from './NavItem'

export interface FloatingNavProps {
  /** Opens the Experience / Theme Selector screen when clicking EHB. */
  onOpenThemeSelector: () => void
}

/** 1024px and up: one top pill. Below that: a top bar plus a bottom icon dock. */
export function FloatingNav({ onOpenThemeSelector }: FloatingNavProps) {
  const { sections, activeIndex, activeSection, goTo } = useSectionNavigation()
  const isMobile = useIsMobile()

  const renderItems = (variant: NavItemProps['variant']) =>
    sections.map((section, index) => (
      <NavItem
        key={section.id}
        section={section}
        variant={variant}
        isActive={index === activeIndex}
        onSelect={() => goTo(index)}
      />
    ))

  return (
    <>
      <header className="fixed inset-x-3 top-[max(0.75rem,env(safe-area-inset-top))] z-20 mx-auto max-w-5xl">
        <GlassPanel className="glass-strong flex items-center justify-between gap-2 rounded-full! py-1.5 pr-1.5 pl-5">
          <button
            type="button"
            onClick={onOpenThemeSelector}
            aria-label="EHB, choose portfolio experience"
            title="Choose Portfolio Experience"
            className="font-display min-h-11 cursor-pointer text-2xl font-bold tracking-wide transition-opacity hover:opacity-80"
          >
            EHB<span className="text-accent">.</span>
          </button>

          {!isMobile ? (
            <nav aria-label="Sections" className="flex items-center">
              <LayoutGroup id="nav-label">{renderItems('label')}</LayoutGroup>
            </nav>
          ) : (
            <span aria-hidden className="truncate text-sm font-medium text-muted">
              {activeSection.title}
            </span>
          )}

          <div className="flex items-center gap-1.5">
            <MusicToggle />
            <ThemeToggle />
          </div>
        </GlassPanel>
      </header>

      {isMobile && (
        <nav
          aria-label="Sections"
          className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-20 mx-auto max-w-md"
        >
          <GlassPanel className="glass-strong flex rounded-full! p-1.5">
            <LayoutGroup id="nav-icon">{renderItems('icon')}</LayoutGroup>
          </GlassPanel>
        </nav>
      )}
    </>
  )
}
