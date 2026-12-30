import { motion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import homeImage from '../../assets/home.webp'
import { PROFILE } from '../../data/profile'
import { SECTION_IMAGES } from '../../data/sectionImages'
import { useTheme } from '../../hooks/useTheme'

export interface LoadingScreenProps {
  /** Fires right when the sandstorm finishes forming the hero name so page elements begin appearing. */
  onNameFormed: () => void
  /** Fires after the dark/parchment loader backdrop finishes fading out into the live page. */
  onComplete: () => void
}

interface SandGrain {
  sx: number
  sy: number
  tx: number
  ty: number
  cx: number
  cy: number
  size: number
  delay: number
  duration: number
  alpha: number
  wobbleAmp: number
  wobbleFreq: number
  isPuff: boolean
  tone: 'bright' | 'gold' | 'deep'
}

interface LetterBuild {
  char: string
  order: number
  offsetX: number
  offsetY: number
}

function preloadHeroImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image()
    const finish = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(resolve, resolve)
      } else {
        resolve()
      }
    }
    img.onload = finish
    img.onerror = () => resolve()
    img.src = src
    if (img.complete) finish()
  })
}

function buildLetters(text: string, startOrder: number): { words: LetterBuild[][]; nextOrder: number } {
  let order = startOrder
  const words = text.split(' ').map((word) =>
    Array.from(word, (char) => {
      const idx = order++
      const angle = ((idx * 137.5) % 360) * (Math.PI / 180)
      const dist = 26 + ((idx * 19) % 28)
      return {
        char,
        order: idx,
        offsetX: Math.round(Math.cos(angle) * dist),
        offsetY: Math.round(Math.sin(angle) * dist * 0.7),
      }
    }),
  )
  return { words, nextOrder: order }
}

function createEdgeSandGrains(
  width: number,
  height: number,
  targetRect: { left: number; top: number; width: number; height: number },
  count: number,
): SandGrain[] {
  const grains: SandGrain[] = []
  const cxCenter = targetRect.left + targetRect.width * 0.5
  const cyCenter = targetRect.top + targetRect.height * 0.5

  for (let i = 0; i < count; i++) {
    const edge = i % 4
    let sx: number
    let sy: number
    const pad = 16
    if (edge === 0) {
      sx = Math.random() * width
      sy = -pad - Math.random() * 60
    } else if (edge === 1) {
      sx = width + pad + Math.random() * 60
      sy = Math.random() * height
    } else if (edge === 2) {
      sx = Math.random() * width
      sy = height + pad + Math.random() * 60
    } else {
      sx = -pad - Math.random() * 60
      sy = Math.random() * height
    }

    const tx = targetRect.left + Math.random() * Math.max(40, targetRect.width)
    const ty = targetRect.top + Math.random() * Math.max(40, targetRect.height)

    const midX = (sx + tx) * 0.5
    const midY = (sy + ty) * 0.5
    const dx = tx - sx
    const dy = ty - sy
    const swirl = (i % 2 === 0 ? 1 : -1) * (0.16 + Math.random() * 0.24)
    const cx = midX - dy * swirl + (cxCenter - midX) * 0.14
    const cy = midY + dx * swirl + (cyCenter - midY) * 0.14

    const isPuff = i % 11 === 0
    const toneRoll = i % 5
    const tone: SandGrain['tone'] = toneRoll === 0 ? 'bright' : toneRoll < 3 ? 'gold' : 'deep'

    grains.push({
      sx,
      sy,
      tx,
      ty,
      cx,
      cy,
      size: isPuff ? 5 + Math.random() * 8 : 0.9 + Math.random() * 1.9,
      delay: Math.random() * 0.34,
      duration: 0.62 + Math.random() * 0.36,
      alpha: isPuff ? 0.12 + Math.random() * 0.12 : 0.45 + Math.random() * 0.5,
      wobbleAmp: isPuff ? 14 : 6 + Math.random() * 12,
      wobbleFreq: 3 + Math.random() * 4,
      isPuff,
      tone,
    })
  }
  return grains
}

/**
 * Full-screen desert sandstorm loading screen: sand rushes inward from every
 * edge of the screen to form "Eshana H Bandara" in its exact Home position,
 * then keeps the formed name solid while fading out only the backdrop so the
 * rest of the page appears around it without the name disappearing.
 */
export function LoadingScreen({ onNameFormed, onComplete }: LoadingScreenProps) {
  const { theme } = useTheme()
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const titleBoxRef = useRef<HTMLDivElement | null>(null)
  const [revealingPage, setRevealingPage] = useState(false)

  const osReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const { line1Words, line2Words } = useMemo(() => {
    const first = buildLetters('Eshana H', 0)
    const second = buildLetters('Bandara', first.nextOrder)
    return { line1Words: first.words, line2Words: second.words }
  }, [])

  const homeFrame = SECTION_IMAGES.home?.frame ?? ''

  // Dense desert sandstorm canvas rushing from all 4 screen edges into the hero name
  useEffect(() => {
    if (osReducedMotion) return
    const canvas = canvasRef.current
    const titleEl = titleBoxRef.current
    if (!canvas || !titleEl) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let width = window.innerWidth
    let height = window.innerHeight
    canvas.width = Math.floor(width * dpr)
    canvas.height = Math.floor(height * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const rect = titleEl.getBoundingClientRect()
    const targetRect =
      rect.width > 10 && rect.height > 10
        ? rect
        : {
            left: width * 0.2,
            top: height * 0.35,
            width: width * 0.4,
            height: 150,
          }

    const grainCount = width < 768 ? 380 : 720
    const grains = createEdgeSandGrains(width, height, targetRect, grainCount)
    const palette =
      theme === 'light'
        ? {
            bright: '178, 128, 40',
            gold: '142, 98, 28',
            deep: '104, 70, 18',
          }
        : {
            bright: '245, 224, 174',
            gold: '220, 188, 120',
            deep: '185, 146, 78',
          }

    const startTime = performance.now()
    let rafId = 0

    const draw = (now: number) => {
      const elapsedSec = (now - startTime) / 1000
      ctx.clearRect(0, 0, width, height)

      let anyActive = false
      for (let i = 0; i < grains.length; i++) {
        const g = grains[i]
        const rawT = (elapsedSec - g.delay) / g.duration
        if (rawT < 0) {
          anyActive = true
          continue
        }
        const t = Math.min(1, rawT)
        if (t < 1) anyActive = true

        const u = 1 - t
        const easeT = 1 - u * u * u
        const inv = 1 - easeT
        const wobble = Math.sin(t * Math.PI * g.wobbleFreq + i) * g.wobbleAmp * u
        const x = inv * inv * g.sx + 2 * inv * easeT * g.cx + easeT * easeT * g.tx + wobble
        const y = inv * inv * g.sy + 2 * inv * easeT * g.cy + easeT * easeT * g.ty + wobble * 0.55

        const fadeIn = Math.min(1, t / 0.12)
        const fadeOut = t > 0.7 ? Math.max(0, 1 - (t - 0.7) / 0.3) : 1
        const alpha = g.alpha * fadeIn * fadeOut
        if (alpha <= 0.01) continue

        const rgb = palette[g.tone]
        if (g.isPuff) {
          const grad = ctx.createRadialGradient(x, y, 0, x, y, g.size * 2.2)
          grad.addColorStop(0, `rgba(${rgb}, ${alpha.toFixed(3)})`)
          grad.addColorStop(1, `rgba(${rgb}, 0)`)
          ctx.fillStyle = grad
          ctx.beginPath()
          ctx.arc(x, y, g.size * 2.2, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`
          ctx.fillRect(x, y, g.size, g.size)
        }
      }

      if (anyActive && elapsedSec < 1.65) {
        rafId = window.requestAnimationFrame(draw)
      }
    }

    rafId = window.requestAnimationFrame(draw)

    const onResize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
    }
  }, [osReducedMotion, theme])

  // Step 1: Wait for sandstorm to finish forming the name -> trigger page reveal while keeping name solid
  // Step 2: Fade loader backdrop cleanly to reveal HomePage underneath, then unmount seamlessly
  useEffect(() => {
    let cancelled = false
    const isDesktop = !window.matchMedia('(max-width: 1023px)').matches
    const heroReady = isDesktop ? preloadHeroImage(homeImage) : Promise.resolve()
    const sandFormed = new Promise<void>((resolve) =>
      window.setTimeout(resolve, osReducedMotion ? 80 : 1080),
    )
    const maxCap = new Promise<void>((resolve) => window.setTimeout(resolve, 1600))

    Promise.race([Promise.all([sandFormed, heroReady]), maxCap]).then(() => {
      if (cancelled) return
      setRevealingPage(true)
      onNameFormed()
      window.setTimeout(() => {
        if (!cancelled) onComplete()
      }, osReducedMotion ? 80 : 480)
    })

    return () => {
      cancelled = true
    }
  }, [onComplete, onNameFormed, osReducedMotion])

  const renderFormingLine = (words: LetterBuild[][], isSurname: boolean) => (
    <span
      className={`flex flex-wrap [justify-content:var(--heading-justify)] gap-x-[0.22em] ${
        isSurname ? 'mt-0.5' : 'sm:flex-nowrap'
      }`}
    >
      {words.map((word, wIdx) => (
        <span key={wIdx} className="inline-flex whitespace-nowrap">
          {word.map((spec) => (
            <motion.span
              key={spec.order}
              initial={
                osReducedMotion
                  ? { opacity: 1 }
                  : {
                      opacity: 0,
                      x: spec.offsetX,
                      y: spec.offsetY,
                      scale: 0.45,
                      filter: 'blur(10px)',
                    }
              }
              animate={{
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                filter: 'none',
              }}
              transition={
                osReducedMotion
                  ? { duration: 0.08 }
                  : {
                      duration: 0.46,
                      delay: 0.24 + spec.order * 0.022,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
              className="inline-block"
            >
              <span className={isSurname ? 'hero-3d-surname' : 'hero-3d-forename'}>
                {spec.char}
              </span>
            </motion.span>
          ))}
        </span>
      ))}
    </span>
  )

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-50 flex min-h-dvh w-full items-center overflow-hidden px-6 pt-24 pb-16 sm:px-10 sm:pt-28 lg:px-16 lg:pt-28 lg:pb-12 ${
        revealingPage ? 'pointer-events-none' : ''
      }`}
    >
      {/* Solid backdrop fades away once the name is formed so the rest of the page appears behind it */}
      <motion.div
        aria-hidden
        initial={{ opacity: 1 }}
        animate={{ opacity: revealingPage ? 0 : 1 }}
        transition={{ duration: osReducedMotion ? 0.08 : 0.46, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 bg-bg"
      />

      {/* Full-viewport desert sandstorm canvas rushing in from all 4 screen edges */}
      <motion.canvas
        ref={canvasRef}
        aria-hidden
        initial={{ opacity: 1 }}
        animate={{ opacity: revealingPage ? 0 : 1 }}
        transition={{ duration: osReducedMotion ? 0.08 : 0.35 }}
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      />

      {/* Exact Hero Geometry matching HomePage so the formed name stays in place with zero shift */}
      <div className="relative z-20 m-auto flex w-full max-w-5xl flex-col justify-between gap-6 lg:gap-8">
        <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-4">
          <div className="min-w-0 flex-1 text-center [--heading-justify:center] lg:pt-20 xl:pt-24 lg:text-left lg:[--heading-justify:flex-start]">
            <p aria-hidden className="invisible mb-2 text-xs font-semibold tracking-[0.28em] uppercase">
              {PROFILE.role}
            </p>

            <div ref={titleBoxRef} className="relative">
              <motion.div
                aria-hidden
                initial={{ opacity: 0.9 }}
                animate={{ opacity: revealingPage ? 0 : 0.9 }}
                transition={{ duration: osReducedMotion ? 0.08 : 0.4 }}
                className="pointer-events-none absolute -inset-x-10 -inset-y-6 rounded-full"
                style={{
                  background:
                    'radial-gradient(ellipse 68% 58% at 48% 60%, var(--glow-hover) 0%, var(--glow) 38%, transparent 78%)',
                }}
              />

              {/* Kept at full opacity:1 until unmount so the name NEVER disappears */}
              <h1 className="font-display relative text-[clamp(2.9rem,1.6rem+6.1vw,7.4rem)] leading-[0.94] font-bold tracking-tight">
                <span className="sr-only">{PROFILE.name}</span>
                <span aria-hidden className="block">
                  {renderFormingLine(line1Words, false)}
                  {renderFormingLine(line2Words, true)}
                </span>
              </h1>
            </div>

            <div
              aria-hidden
              className="invisible mx-auto mt-3.5 min-h-[4.75rem] max-w-prose sm:min-h-[5rem] lg:mx-0"
            />
            <div aria-hidden className="invisible mt-5 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <span className="inline-flex min-h-(--control-height) items-center px-6 text-sm font-semibold">
                View Projects
              </span>
            </div>
          </div>

          {homeFrame && (
            <div aria-hidden className={`invisible hidden shrink-0 lg:block ${homeFrame}`} />
          )}
        </div>
      </div>
    </div>
  )
}
