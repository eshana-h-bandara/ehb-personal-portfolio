import { motion, useInView, useReducedMotion, type Variants } from 'framer-motion'
import { useMemo, useRef } from 'react'
import { TRANSITION_EASE } from '../../data/motion'
import { useIsMobile } from '../../hooks/useIsMobile'

interface LetterSpec {
  char: string
  key: string
  order: number
  scatterX: number
  scatterY: number
}

/** Splits text into words of letters with wind-borne dust scatter origins. */
function buildLineWords(text: string, seen: Record<string, number>, startOrder: number) {
  let order = startOrder
  const words = text.split(' ').map((word) =>
    Array.from(word, (char) => {
      seen[char] = (seen[char] ?? 0) + 1
      const idx = order++
      const angle = ((idx * 137.5) % 360) * (Math.PI / 180)
      const radius = 24 + ((idx * 17) % 26)
      return {
        char,
        key: `${char}-${seen[char]}`,
        order: idx,
        scatterX: Math.round(Math.cos(angle) * radius - 18),
        scatterY: Math.round(Math.sin(angle) * radius * 0.65 - 10),
      } satisfies LetterSpec
    }),
  )
  return { words, nextOrder: order }
}

const CONVERGING_DUST = Array.from({ length: 18 }, (_, i) => {
  const angle = ((i * 137.5) % 360) * (Math.PI / 180)
  const dist = 48 + (i % 4) * 24
  return {
    id: i,
    left: `${4 + ((i * 17) % 90)}%`,
    top: `${10 + ((i * 29) % 80)}%`,
    fromX: Math.round(Math.cos(angle) * dist - 22),
    fromY: Math.round(Math.sin(angle) * dist * 0.5 - 8),
    size: 2.5 + (i % 3) * 1.4,
    delay: (i % 6) * 0.04,
  }
})

const WIND_NAME_DUST = [
  { id: 1, top: '14%', size: 3.5, width: 3, duration: 4.8, delay: -1.1, driftY: -14, opacity: 0.78 },
  { id: 2, top: '28%', size: 2.6, width: 26, duration: 4.2, delay: -2.8, driftY: 8, opacity: 0.42 },
  { id: 3, top: '38%', size: 3.8, width: 3.8, duration: 5.4, delay: -0.6, driftY: -16, opacity: 0.82 },
  { id: 4, top: '52%', size: 2.4, width: 34, duration: 4.6, delay: -3.4, driftY: 10, opacity: 0.38 },
  { id: 5, top: '62%', size: 3.4, width: 3.4, duration: 5.1, delay: -1.9, driftY: -12, opacity: 0.74 },
  { id: 6, top: '74%', size: 2.2, width: 28, duration: 3.8, delay: -2.1, driftY: 12, opacity: 0.4 },
  { id: 7, top: '84%', size: 3.2, width: 3.2, duration: 4.4, delay: -0.3, driftY: -14, opacity: 0.76 },
  { id: 8, top: '46%', size: 3, width: 3, duration: 3.9, delay: -1.5, driftY: -8, opacity: 0.72 },
  { id: 9, top: '92%', size: 2.6, width: 32, duration: 4.9, delay: -2.5, driftY: 8, opacity: 0.45 },
  { id: 10, top: '22%', size: 2.8, width: 2.8, duration: 4.1, delay: -3.1, driftY: 14, opacity: 0.68 },
  { id: 11, top: '68%', size: 3.6, width: 3.6, duration: 5.6, delay: -0.9, driftY: -18, opacity: 0.75 },
  { id: 12, top: '88%', size: 2.8, width: 2.8, duration: 4.3, delay: -1.7, driftY: -10, opacity: 0.7 },
]

export interface HomeHeroTitleProps {
  id?: string
  firstLine: string
  secondLine: string
  /** Skips the scatter-in entrance when LoadingScreen already formed the name in place. */
  skipEntrance?: boolean
  /** Keeps HomePage's underlying title hidden while LoadingScreen holds the solid name on top, then swaps in one frame. */
  hiddenWhileLoading?: boolean
}

/**
 * Monumental two-line hero title ("Eshana H" / "Bandara").
 * Letters materialize from swirling golden dust, rest inside a continuous wind-dust
 * stream, and render "Bandara" with sculpted 3D extrusion on the second line.
 */
export function HomeHeroTitle({
  id,
  firstLine,
  secondLine,
  skipEntrance = false,
  hiddenWhileLoading = false,
}: HomeHeroTitleProps) {
  const reducedMotion = useReducedMotion()
  const isMobile = useIsMobile()
  const containerRef = useRef<HTMLDivElement | null>(null)
  const isInView = useInView(containerRef, { amount: 'some' })
  const words = useMemo(() => {
    const seen: Record<string, number> = {}
    const first = buildLineWords(firstLine, seen, 0)
    const second = buildLineWords(secondLine, seen, first.nextOrder)
    return { line1Words: first.words, line2Words: second.words }
  }, [firstLine, secondLine])
  const { line1Words, line2Words } = words

  const letterVariants = (spec: LetterSpec): Variants => {
    if (reducedMotion || isMobile || skipEntrance) {
      return {
        enter: { opacity: 1, x: 0, y: 0, scale: 1 },
        center: { opacity: 1, x: 0, y: 0, scale: 1, transition: { duration: 0 } },
      }
    }

    return {
      enter: {
        opacity: 0,
        x: spec.scatterX,
        y: spec.scatterY,
        scale: 0.48,
      },
      center: {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        transition: {
          duration: 0.58,
          delay: 0.04 + spec.order * 0.022,
          ease: TRANSITION_EASE,
        },
      },
    }
  }

  const renderLine = (words: LetterSpec[][], is3DSurname: boolean) => (
    <span
      className={`flex flex-wrap [justify-content:var(--heading-justify)] gap-x-[0.22em] ${
        is3DSurname ? 'mt-0.5' : 'sm:flex-nowrap'
      }`}
    >
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-flex whitespace-nowrap">
          {word.map((spec) => (
            <motion.span
              key={spec.key}
              variants={letterVariants(spec)}
              className="inline-block"
            >
              <span
                className={`${
                  is3DSurname ? 'hero-3d-surname' : 'hero-3d-forename'
                } ${!reducedMotion && isInView && !hiddenWhileLoading ? 'hero-letter-wave' : ''}`}
                style={
                  !reducedMotion && isInView && !hiddenWhileLoading
                    ? { animationDelay: `${(spec.order * 0.14).toFixed(2)}s` }
                    : undefined
                }
              >
                {spec.char}
              </span>
            </motion.span>
          ))}
        </span>
      ))}
    </span>
  )

  return (
    <div ref={containerRef} className="relative">
      {/* Soft golden dust cushion beneath the name so the text sits in dust */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-10 -inset-y-6 rounded-full opacity-90"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 48% 60%, var(--glow-hover) 0%, var(--glow) 38%, color-mix(in srgb, var(--accent) 8%, transparent) 62%, transparent 78%)',
        }}
      />

      {/* Converging dust motes when Home enters directly without LoadingScreen */}
      {!reducedMotion && !isMobile && !skipEntrance && (
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-x-6 -inset-y-4 overflow-hidden"
        >
          {CONVERGING_DUST.map((mote) => (
            <motion.span
              key={mote.id}
              className="absolute rounded-full bg-accent"
              style={{
                left: mote.left,
                top: mote.top,
                width: mote.size,
                height: mote.size,
                boxShadow: '0 0 10px var(--glow-hover)',
              }}
              initial={{ x: mote.fromX, y: mote.fromY, opacity: 0, scale: 1.5 }}
              animate={{
                x: [mote.fromX, mote.fromX * 0.2, 0],
                y: [mote.fromY, mote.fromY * 0.2, -6],
                opacity: [0, 0.85, 0],
                scale: [1.4, 1, 0.2],
              }}
              transition={{
                duration: 0.9,
                delay: mote.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          ))}
        </div>
      )}

      {/* Continuous wind-carried dust motes drifting across and off the name (paused when off-screen) */}
      {!reducedMotion && !isMobile && isInView && (
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-x-6 -inset-y-3 z-10 overflow-hidden"
        >
          {WIND_NAME_DUST.map((d) => (
            <motion.div
              key={d.id}
              className="absolute inset-x-0"
              style={{ top: d.top }}
              initial={{ x: '-6%', y: 0, opacity: 0 }}
              animate={{
                x: ['-6%', '104%'],
                y: [0, d.driftY * 0.5, d.driftY],
                opacity: [0, d.opacity, d.opacity, 0],
              }}
              transition={{
                duration: d.duration,
                delay: d.delay,
                repeat: Infinity,
                ease: 'linear',
                times: [0, 0.14, 0.84, 1],
              }}
            >
              <span
                className="block rounded-full bg-accent-secondary"
                style={{
                  width: d.width,
                  height: d.size,
                  boxShadow: '0 0 10px var(--glow-hover)',
                  background:
                    d.width > d.size
                      ? 'linear-gradient(90deg, transparent, var(--accent-secondary), transparent)'
                      : undefined,
                }}
              />
            </motion.div>
          ))}
        </div>
      )}

      <h1
        id={id}
        className={`font-display relative text-[clamp(2.9rem,1.6rem+6.1vw,7.4rem)] leading-[0.94] font-bold tracking-tight ${
          hiddenWhileLoading ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <span className="sr-only">{`${firstLine} ${secondLine}`}</span>
        <span aria-hidden className="block">
          {renderLine(line1Words, false)}
          {renderLine(line2Words, true)}
        </span>
      </h1>
    </div>
  )
}
