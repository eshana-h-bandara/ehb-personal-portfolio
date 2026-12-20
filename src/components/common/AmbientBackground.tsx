import { motion, useReducedMotion } from 'framer-motion'
import { useTheme } from '../../hooks/useTheme'

interface WindParticle {
  id: number
  kind: 'leaf' | 'dust'
  top: string
  size: number
  duration: number
  delay: number
  driftY: number
  rotateEnd: number
  opacity: number
}

/**
 * Negative delays ensure particles are already mid-flight at t=0,
 * while off-screen start/end coordinates (-12vw to 112vw) make the
 * wind loop completely seamless with no visible start or end.
 */
const ANCIENT_WIND_PARTICLES: WindParticle[] = [
  { id: 1, kind: 'leaf', top: '14%', size: 16, duration: 18, delay: -3, driftY: 75, rotateEnd: 290, opacity: 0.34 },
  { id: 2, kind: 'dust', top: '22%', size: 3, duration: 14, delay: -9, driftY: -35, rotateEnd: 0, opacity: 0.48 },
  { id: 3, kind: 'leaf', top: '38%', size: 13, duration: 22, delay: -14, driftY: 95, rotateEnd: -240, opacity: 0.28 },
  { id: 4, kind: 'dust', top: '46%', size: 2.5, duration: 12, delay: -5, driftY: 28, rotateEnd: 0, opacity: 0.42 },
  { id: 5, kind: 'leaf', top: '62%', size: 18, duration: 20, delay: -11, driftY: -65, rotateEnd: 330, opacity: 0.3 },
  { id: 6, kind: 'dust', top: '74%', size: 3.5, duration: 16, delay: -2, driftY: -45, rotateEnd: 0, opacity: 0.5 },
  { id: 7, kind: 'leaf', top: '82%', size: 14, duration: 24, delay: -18, driftY: -80, rotateEnd: 220, opacity: 0.26 },
  { id: 8, kind: 'dust', top: '12%', size: 2, duration: 13, delay: -7, driftY: 40, rotateEnd: 0, opacity: 0.38 },
  { id: 9, kind: 'dust', top: '55%', size: 3, duration: 15, delay: -12, driftY: -25, rotateEnd: 0, opacity: 0.45 },
  { id: 10, kind: 'leaf', top: '28%', size: 12, duration: 19, delay: -6, driftY: 60, rotateEnd: -280, opacity: 0.25 },
  { id: 11, kind: 'dust', top: '88%', size: 2.5, duration: 17, delay: -10, driftY: -50, rotateEnd: 0, opacity: 0.4 },
  { id: 12, kind: 'dust', top: '33%', size: 3.5, duration: 11, delay: -1, driftY: 32, rotateEnd: 0, opacity: 0.52 },
]

const TECH_PARTICLES = [
  { id: 1, left: '14%', top: '22%', size: 3, delay: 0, duration: 9 },
  { id: 2, left: '34%', top: '68%', size: 2.5, delay: 1.5, duration: 11 },
  { id: 3, left: '58%', top: '28%', size: 3.5, delay: 0.8, duration: 10 },
  { id: 4, left: '78%', top: '62%', size: 2.5, delay: 2.2, duration: 12 },
  { id: 5, left: '88%', top: '24%', size: 3, delay: 1.1, duration: 9.5 },
  { id: 6, left: '22%', top: '82%', size: 2, delay: 3, duration: 13 },
]

/** Theme-aware ambient atmosphere that sits behind all sections. */
export function AmbientBackground() {
  const { experienceTheme } = useTheme()
  const reducedMotion = useReducedMotion()
  const isFuturistic = experienceTheme === 'futuristic'
  const isAncient = experienceTheme === 'ancient'

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <span className="ambient -top-[20vmax] -left-[14vmax]" />
      <span className="ambient -right-[16vmax] -bottom-[24vmax] [animation-delay:-13s]" />

      {isFuturistic ? (
        <>
          <span className="tech-grid" />
          <svg
            className="absolute inset-0 h-full w-full opacity-[0.14]"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 140 H180 L230 190 H460"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="1"
            />
            <circle cx="460" cy="190" r="3" fill="var(--accent)" />
            <path
              d="M100% 72% H78% L73% 65% H55%"
              fill="none"
              stroke="var(--accent-secondary)"
              strokeWidth="1"
            />
          </svg>
          {!reducedMotion &&
            TECH_PARTICLES.map((p) => (
              <motion.span
                key={p.id}
                className="absolute rounded-full bg-accent/45"
                style={{
                  left: p.left,
                  top: p.top,
                  width: p.size,
                  height: p.size,
                  boxShadow: '0 0 10px var(--glow-hover)',
                }}
                animate={{
                  y: [0, -18, 0],
                  opacity: [0.18, 0.58, 0.18],
                }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}
        </>
      ) : isAncient ? (
        <>
          <span className="lightbeam" />
          {/* Seamless wind-swept leaves and dust motes for Ancient Cinematic */}
          {!reducedMotion &&
            ANCIENT_WIND_PARTICLES.map((p) => (
              <motion.div
                key={p.id}
                className="absolute left-0 will-change-transform"
                style={{ top: p.top }}
                initial={{ x: '-12vw', y: 0, rotate: 0, opacity: 0 }}
                animate={{
                  x: ['-12vw', '112vw'],
                  y: [0, p.driftY * 0.45, -p.driftY * 0.25, p.driftY],
                  rotate: p.kind === 'leaf' ? [0, p.rotateEnd] : 0,
                  opacity: [0, p.opacity, p.opacity, 0],
                }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: 'linear',
                  times: [0, 0.1, 0.9, 1],
                }}
              >
                {p.kind === 'leaf' ? (
                  <svg
                    width={p.size}
                    height={p.size}
                    viewBox="0 0 24 24"
                    fill="var(--accent)"
                    style={{ filter: 'drop-shadow(0 0 6px var(--glow))' }}
                  >
                    <path d="M19.5 4.5C13 4.5 7.5 8 5.2 14.2c-.6 1.6-.7 3.2-.5 4.8 1.6.2 3.2.1 4.8-.5C15.7 16.2 19.2 10.7 19.5 4.5Zm-11.2 11c2.5-3 5.6-5.5 8.9-7.1-2 2.8-4.5 5.4-7.4 7.5-.5-.1-1-.2-1.5-.4Z" />
                  </svg>
                ) : (
                  <span
                    className="block rounded-full bg-accent"
                    style={{
                      width: p.size,
                      height: p.size,
                      boxShadow: '0 0 8px var(--glow-hover)',
                    }}
                  />
                )}
              </motion.div>
            ))}
        </>
      ) : (
        <span className="lightbeam opacity-30" />
      )}

      <span className="grain" />
      <span className="vignette" />
    </div>
  )
}
