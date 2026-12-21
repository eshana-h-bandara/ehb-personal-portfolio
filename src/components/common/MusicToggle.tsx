import { Volume2, VolumeX } from 'lucide-react'
import { useEffect, useState } from 'react'
import { ancientAmbientAudio, MUSIC_STORAGE_KEY } from '../../audio/ancientAmbientAudio'
import { useTheme } from '../../hooks/useTheme'
import { IconButton } from './IconButton'

export function MusicToggle() {
  const { experienceTheme } = useTheme()
  const [playing, setPlaying] = useState(() => ancientAmbientAudio.getPlaying())

  useEffect(() => {
    const sync = () => setPlaying(ancientAmbientAudio.getPlaying())
    window.addEventListener('ehb-music-state', sync)
    return () => window.removeEventListener('ehb-music-state', sync)
  }, [])

  // Pause ancient music if experience theme is not ancient
  useEffect(() => {
    if (experienceTheme !== 'ancient' && ancientAmbientAudio.getPlaying()) {
      ancientAmbientAudio.stop()
    }
  }, [experienceTheme])

  const toggle = () => {
    if (playing) {
      ancientAmbientAudio.stop()
      try {
        localStorage.setItem(MUSIC_STORAGE_KEY, 'false')
      } catch {
        // Ignore storage errors
      }
    } else {
      ancientAmbientAudio.start()
      try {
        localStorage.setItem(MUSIC_STORAGE_KEY, 'true')
      } catch {
        // Ignore storage errors
      }
    }
  }

  const label = playing ? 'Pause ancient ambient music' : 'Play ancient ambient music'

  return (
    <IconButton label={label} onClick={toggle} aria-pressed={playing}>
      {playing ? (
        <Volume2 aria-hidden className="size-4 text-accent" />
      ) : (
        <VolumeX aria-hidden className="size-4" />
      )}
    </IconButton>
  )
}
