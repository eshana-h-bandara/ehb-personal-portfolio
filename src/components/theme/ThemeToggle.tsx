import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'
import { IconButton } from '../common/IconButton'

/** Switches between light and dark mode; the icon reflects the current mode. */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const reducedMotion = useReducedMotion()
  const Icon = theme === 'dark' ? Moon : Sun
  const turn = reducedMotion ? 0 : 90

  return (
    <IconButton
      label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      onClick={toggleTheme}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, rotate: -turn }}
          animate={{ opacity: 1, rotate: 0 }}
          exit={{ opacity: 0, rotate: turn }}
          transition={{ duration: 0.15 }}
        >
          <Icon aria-hidden className="size-5" />
        </motion.span>
      </AnimatePresence>
    </IconButton>
  )
}
