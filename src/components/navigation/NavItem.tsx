import { motion, useReducedMotion } from 'framer-motion'
import type { SectionDefinition } from '../../types/portfolio'

export interface NavItemProps {
  section: SectionDefinition
  isActive: boolean
  /** `label` for the desktop bar, `icon` for the bottom dock. */
  variant: 'label' | 'icon'
  onSelect: () => void
}

export function NavItem({ section, isActive, variant, onSelect }: NavItemProps) {
  const reducedMotion = useReducedMotion()
  const Icon = section.icon
  const isIcon = variant === 'icon'

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      whileHover={reducedMotion ? undefined : { y: -1 }}
      whileTap={reducedMotion ? undefined : { scale: 0.94 }}
      aria-current={isActive ? 'page' : undefined}
      aria-label={section.title}
      title={section.title}
      className={`relative flex min-h-11 cursor-pointer items-center justify-center rounded-full text-sm font-medium transition-colors ${
        isIcon ? 'min-w-0 flex-1' : 'px-3 xl:px-4'
      } ${isActive ? 'text-on-accent' : 'text-muted hover:bg-accent-soft hover:text-fg'}`}
    >
      {isActive && (
        <motion.span
          aria-hidden
          layoutId={`nav-indicator-${variant}`}
          className="glass-accent absolute inset-0 z-0 rounded-full"
          transition={
            reducedMotion
              ? { duration: 0 }
              : { type: 'spring', stiffness: 540, damping: 38, mass: 0.55 }
          }
        />
      )}
      <span className="relative z-10">
        {isIcon ? <Icon aria-hidden className="size-5" /> : section.label}
      </span>
    </motion.button>
  )
}
