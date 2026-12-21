import {
  useCallback,
  useLayoutEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react'
import { flushSync } from 'react-dom'
import { ThemeContext } from '../context/themeContext'
import type { Theme, ThemePreference } from '../types/portfolio'
import {
  COLOR_MODE_STORAGE_KEY,
  DEFAULT_THEME_ID,
  isExperienceThemeId,
  THEMES,
  THEME_STORAGE_KEY,
} from './theme.config'
import type { ExperienceThemeId } from './theme.types'

const DARK_QUERY = '(prefers-color-scheme: dark)'

function readSavedExperienceTheme(): { id: ExperienceThemeId; saved: boolean } {
  try {
    const raw = localStorage.getItem(THEME_STORAGE_KEY)
    // Temporarily lock to 'ancient' while other modes are disabled.
    if (isExperienceThemeId(raw) && raw === 'ancient') {
      return { id: raw, saved: true }
    }
  } catch {
    // localStorage may be unavailable
  }
  return { id: DEFAULT_THEME_ID, saved: false }
}

function readColorPreference(): ThemePreference {
  try {
    const value = localStorage.getItem(COLOR_MODE_STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : 'dark'
  } catch {
    return 'dark'
  }
}

function subscribeToSystemTheme(onChange: () => void) {
  const media = window.matchMedia(DARK_QUERY)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

function getSystemTheme(): Theme {
  return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light'
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const initialExperience = useMemo(() => readSavedExperienceTheme(), [])
  const [experienceTheme, setExperienceState] = useState<ExperienceThemeId>(initialExperience.id)
  const [preference, setStoredPreference] = useState<ThemePreference>(readColorPreference)
  const systemTheme = useSyncExternalStore(subscribeToSystemTheme, getSystemTheme)
  const theme = preference === 'system' ? systemTheme : preference

  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.experience = experienceTheme
    root.classList.toggle('dark', theme === 'dark')
    root.style.colorScheme = theme
  }, [experienceTheme, theme])

  const runWithViewTransition = useCallback((apply: () => void) => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion || !('startViewTransition' in document)) {
      apply()
      return
    }
    document.startViewTransition(() => flushSync(apply))
  }, [])

  const setExperienceTheme = useCallback(
    (id: ExperienceThemeId) => {
      // Temporarily block other modes.
      const nextId: ExperienceThemeId = id === 'ancient' ? 'ancient' : DEFAULT_THEME_ID
      try {
        localStorage.setItem(THEME_STORAGE_KEY, nextId)
      } catch {
        // Ignore storage errors
      }
      runWithViewTransition(() => setExperienceState(nextId))
    },
    [runWithViewTransition],
  )

  const toggleExperienceTheme = useCallback(() => {
    setExperienceTheme('ancient')
  }, [setExperienceTheme])

  const setPreference = useCallback(
    (next: ThemePreference) => {
      try {
        localStorage.setItem(COLOR_MODE_STORAGE_KEY, next)
      } catch {
        // Ignore storage errors
      }
      runWithViewTransition(() => setStoredPreference(next))
    },
    [runWithViewTransition],
  )

  const toggleTheme = useCallback(
    () => setPreference(theme === 'dark' ? 'light' : 'dark'),
    [theme, setPreference],
  )

  const value = useMemo(
    () => ({
      experienceTheme,
      themeConfig: THEMES[experienceTheme],
      hasSavedTheme: initialExperience.saved,
      setExperienceTheme,
      toggleExperienceTheme,
      theme,
      preference,
      setPreference,
      toggleTheme,
    }),
    [
      experienceTheme,
      initialExperience.saved,
      setExperienceTheme,
      toggleExperienceTheme,
      theme,
      preference,
      setPreference,
      toggleTheme,
    ],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
