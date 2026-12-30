import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useEffect, useState } from 'react'
import { useIsMobile } from '../../hooks/useIsMobile'
import { useTheme } from '../../hooks/useTheme'

interface WindParticle {
  id: number
  kind: 'leaf' | 'dust'
  top: string
  size: number
  duration: number
  delay: number
  driftY: number
  depthZ: number
  rotateXEnd: number
  rotateYEnd: number
  rotateZEnd: number
  opacity: number
}

/**
 * Negative delays keep particles mid-flight at t=0 across 3 depth planes (far, mid, near)
 * inside a CSS 3D perspective stage, creating layered spatial depth with leaves and dust.
 */
const ANCIENT_WIND_PARTICLES: WindParticle[] = [
  // Far horizon plane (z < 0)
  { id: 1, kind: 'leaf', top: '18%', size: 12, duration: 24, delay: -6, driftY: 56, depthZ: -260, rotateXEnd: 220, rotateYEnd: 180, rotateZEnd: 240, opacity: 0.22 },
  { id: 2, kind: 'dust', top: '30%', size: 2.5, duration: 19, delay: -11, driftY: -30, depthZ: -220, rotateXEnd: 0, rotateYEnd: 0, rotateZEnd: 0, opacity: 0.36 },
  { id: 3, kind: 'leaf', top: '58%', size: 13, duration: 26, delay: -17, driftY: -48, depthZ: -240, rotateXEnd: -190, rotateYEnd: 210, rotateZEnd: -210, opacity: 0.22 },
  { id: 4, kind: 'dust', top: '72%', size: 2.5, duration: 21, delay: -4, driftY: 36, depthZ: -180, rotateXEnd: 0, rotateYEnd: 0, rotateZEnd: 0, opacity: 0.34 },
  { id: 5, kind: 'dust', top: '46%', size: 2.2, duration: 18, delay: -9, driftY: -24, depthZ: -200, rotateXEnd: 0, rotateYEnd: 0, rotateZEnd: 0, opacity: 0.34 },

  // Midground plane (z ~ 0)
  { id: 6, kind: 'leaf', top: '15%', size: 16, duration: 18, delay: -3, driftY: 72, depthZ: -20, rotateXEnd: 260, rotateYEnd: 310, rotateZEnd: 290, opacity: 0.38 },
  { id: 7, kind: 'dust', top: '24%', size: 3, duration: 14, delay: -9, driftY: -35, depthZ: 10, rotateXEnd: 0, rotateYEnd: 0, rotateZEnd: 0, opacity: 0.5 },
  { id: 8, kind: 'leaf', top: '40%', size: 14, duration: 21, delay: -14, driftY: 84, depthZ: 30, rotateXEnd: -240, rotateYEnd: 220, rotateZEnd: -240, opacity: 0.34 },
  { id: 9, kind: 'dust', top: '50%', size: 3, duration: 12, delay: -5, driftY: 26, depthZ: -10, rotateXEnd: 0, rotateYEnd: 0, rotateZEnd: 0, opacity: 0.46 },
  { id: 10, kind: 'leaf', top: '64%', size: 18, duration: 19, delay: -11, driftY: -60, depthZ: 40, rotateXEnd: 300, rotateYEnd: -240, rotateZEnd: 330, opacity: 0.34 },
  { id: 11, kind: 'dust', top: '74%', size: 3.5, duration: 15, delay: -2, driftY: -42, depthZ: 25, rotateXEnd: 0, rotateYEnd: 0, rotateZEnd: 0, opacity: 0.52 },
  { id: 12, kind: 'dust', top: '56%', size: 3, duration: 15, delay: -12, driftY: -22, depthZ: 0, rotateXEnd: 0, rotateYEnd: 0, rotateZEnd: 0, opacity: 0.48 },

  // Foreground plane (z > 0)
  { id: 13, kind: 'leaf', top: '28%', size: 21, duration: 15, delay: -6, driftY: 64, depthZ: 150, rotateXEnd: 340, rotateYEnd: 280, rotateZEnd: -280, opacity: 0.44 },
  { id: 14, kind: 'dust', top: '18%', size: 4, duration: 11, delay: -7, driftY: 42, depthZ: 170, rotateXEnd: 0, rotateYEnd: 0, rotateZEnd: 0, opacity: 0.58 },
  { id: 15, kind: 'dust', top: '84%', size: 4.5, duration: 13, delay: -10, driftY: -54, depthZ: 140, rotateXEnd: 0, rotateYEnd: 0, rotateZEnd: 0, opacity: 0.54 },
  { id: 16, kind: 'leaf', top: '80%', size: 19, duration: 17, delay: -15, driftY: -78, depthZ: 130, rotateXEnd: -280, rotateYEnd: 320, rotateZEnd: 240, opacity: 0.38 },
  { id: 17, kind: 'dust', top: '34%', size: 3.8, duration: 10, delay: -1, driftY: 34, depthZ: 160, rotateXEnd: 0, rotateYEnd: 0, rotateZEnd: 0, opacity: 0.6 },
  { id: 18, kind: 'dust', top: '68%', size: 3.2, duration: 12, delay: -8, driftY: -36, depthZ: 120, rotateXEnd: 0, rotateYEnd: 0, rotateZEnd: 0, opacity: 0.5 },
]

/** Theme-aware 3D ancient horizon atmosphere that smoothly blurs into dust as the page scrolls past Home. */
export function AmbientBackground() {
  const { experienceTheme } = useTheme()
  const reducedMotion = useReducedMotion()
  const isMobile = useIsMobile()
  const isAncient = experienceTheme === 'ancient'

  const [scrollZone, setScrollZone] = useState<'home' | 'transition' | 'dust'>('home')
  const rawScrollProgress = useMotionValue(0)
  const smoothProgress = useSpring(rawScrollProgress, {
    stiffness: 65,
    damping: 22,
    mass: 0.8,
  })

  const horizonOpacity = useTransform(smoothProgress, [0, 0.72], [1, 0])
  const blurredHorizonOpacity = useTransform(smoothProgress, [0, 0.35, 0.92], [0, 0.75, 0])
  const floorOpacity = useTransform(smoothProgress, [0, 0.72], [1, 0])
  const dustVeilOpacity = useTransform(smoothProgress, [0.06, 0.92], [0, 1])
  const dustSurgeOpacity = useTransform(smoothProgress, [0, 0.45, 1], [0, 0.75, 0.38])
  const crispParticlesOpacity = useTransform(smoothProgress, [0, 0.75], [1, 0])
  const blurredParticlesOpacity = useTransform(smoothProgress, [0.15, 0.9], [0, 1])

  const rawTiltX = useMotionValue(0)
  const rawTiltY = useMotionValue(0)
  const tiltX = useSpring(rawTiltX, { stiffness: 45, damping: 18, mass: 0.6 })
  const tiltY = useSpring(rawTiltY, { stiffness: 45, damping: 18, mass: 0.6 })

  useEffect(() => {
    const updateScrollProgress = () => {
      const vh = Math.max(window.innerHeight, 1)
      const p = Math.min(1, Math.max(0, window.scrollY / (vh * 0.78)))
      rawScrollProgress.set(p)
    }

    updateScrollProgress()
    window.addEventListener('scroll', updateScrollProgress, { passive: true })
    window.addEventListener('resize', updateScrollProgress, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateScrollProgress)
      window.removeEventListener('resize', updateScrollProgress)
    }
  }, [rawScrollProgress])

  useEffect(() => {
    const syncZone = (v: number) => {
      const next = v <= 0.02 ? 'home' : v >= 0.96 ? 'dust' : 'transition'
      setScrollZone((prev) => (prev === next ? prev : next))
    }
    syncZone(smoothProgress.get())
    return smoothProgress.on('change', syncZone)
  }, [smoothProgress])

  useEffect(() => {
    if (reducedMotion || isMobile) {
      rawTiltX.set(0)
      rawTiltY.set(0)
      return
    }
    const handlePointerMove = (e: PointerEvent) => {
      const progress = rawScrollProgress.get()
      const weight = 1 - progress
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      rawTiltY.set(nx * 6 * weight)
      rawTiltX.set(-ny * 4.5 * weight)
    }
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [isMobile, rawScrollProgress, rawTiltX, rawTiltY, reducedMotion])

  const particles = isMobile ? ANCIENT_WIND_PARTICLES.slice(5, 10) : ANCIENT_WIND_PARTICLES

  return (
    <div
      aria-hidden
      className="ancient-3d-stage pointer-events-none absolute inset-0 overflow-hidden"
    >
      <motion.div
        className="relative h-full w-full"
        style={{
          transformStyle: 'preserve-3d',
          rotateX: reducedMotion || isMobile ? 0 : tiltX,
          rotateY: reducedMotion || isMobile ? 0 : tiltY,
        }}
      >
        <span className="ambient -top-[20vmax] -left-[14vmax]" />
        <span className="ambient -right-[16vmax] -bottom-[24vmax] [animation-delay:-13s]" />

        {/* 1a. Crisp 2D Desert Horizon Sky & Distant Silhouettes (Home) */}
        {isAncient && (
          <motion.div
            className="absolute inset-0"
            style={{ opacity: horizonOpacity }}
          >
            <div className="ancient-horizon-sky" />

            <div
              className="absolute top-[55%] left-1/2 size-[38vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50"
              style={{
                background:
                  'radial-gradient(circle, color-mix(in srgb, var(--accent-secondary) 45%, transparent) 0%, var(--glow) 44%, transparent 74%)',
              }}
            />

            <svg
              viewBox="0 0 1440 240"
              preserveAspectRatio="none"
              className="absolute top-[39%] -left-[8%] h-[21%] w-[116%] opacity-35"
            >
              <path
                d="M0,240 L0,185 L120,165 L195,112 L270,165 L340,168 L368,125 L395,125 L418,168 L520,178 L630,148 L720,92 L810,148 L915,172 L960,136 L985,136 L985,118 L1008,118 L1008,142 L1060,170 L1185,132 L1275,170 L1370,154 L1440,174 L1440,240 Z"
                fill="color-mix(in srgb, var(--accent) 26%, var(--bg))"
              />
            </svg>

            <svg
              viewBox="0 0 1440 220"
              preserveAspectRatio="none"
              className="absolute top-[43%] -left-[6%] h-[18%] w-[112%] opacity-52"
            >
              <path
                d="M0,220 L0,178 Q180,140 360,172 T720,164 T1090,158 T1440,176 L1440,220 Z"
                fill="color-mix(in srgb, var(--bg) 74%, var(--accent))"
              />
              <g fill="color-mix(in srgb, var(--accent) 32%, var(--bg))">
                <rect x="210" y="128" width="12" height="44" />
                <rect x="234" y="124" width="12" height="48" />
                <rect x="258" y="134" width="12" height="38" />
                <rect x="206" y="122" width="44" height="6" />
                <rect x="1110" y="132" width="10" height="38" />
                <rect x="1132" y="126" width="10" height="44" />
                <rect x="1154" y="138" width="10" height="32" />
                <rect x="1106" y="122" width="42" height="5" />
              </g>
            </svg>

            {/* Layered sunlit & shadowed desert sand dunes */}
            <svg
              viewBox="0 0 1440 380"
              preserveAspectRatio="none"
              className="absolute top-[52%] -left-[6%] h-[48%] w-[112%]"
            >
              <defs>
                <linearGradient id="dune-far" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
                  <stop offset="55%" stopColor="var(--bg)" stopOpacity="0.82" />
                  <stop offset="100%" stopColor="var(--bg)" stopOpacity="0.96" />
                </linearGradient>
                <linearGradient id="dune-mid" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="var(--accent-secondary)" stopOpacity="0.24" />
                  <stop offset="45%" stopColor="var(--accent)" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="var(--bg)" stopOpacity="0.98" />
                </linearGradient>
                <linearGradient id="dune-near" x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.2" />
                  <stop offset="50%" stopColor="var(--bg)" stopOpacity="0.88" />
                  <stop offset="100%" stopColor="var(--bg)" stopOpacity="1" />
                </linearGradient>
              </defs>

              {/* Far sweeping dune */}
              <path
                d="M0,120 C240,56 440,118 720,76 C990,36 1210,96 1440,62 L1440,380 L0,380 Z"
                fill="url(#dune-far)"
              />
              {/* Mid-ground sculpted desert ridge */}
              <path
                d="M0,175 C260,126 480,204 780,148 C1040,100 1240,168 1440,138 L1440,380 L0,380 Z"
                fill="url(#dune-mid)"
              />
              {/* Foreground dark sand swell */}
              <path
                d="M0,256 C320,214 580,286 920,236 C1160,202 1320,248 1440,226 L1440,380 L0,380 Z"
                fill="url(#dune-near)"
              />
            </svg>
          </motion.div>
        )}

        {/* 1b. Soft pre-feathered horizon glow echo for 60fps crossfade into dust (no live CSS blur) */}
        {isAncient && !reducedMotion && !isMobile && (
          <motion.div
            className="absolute inset-0"
            style={{
              opacity: blurredHorizonOpacity,
              background:
                'radial-gradient(ellipse 80% 24% at 50% 57%, color-mix(in srgb, var(--accent-secondary) 26%, transparent) 0%, color-mix(in srgb, var(--accent) 12%, transparent) 46%, transparent 78%)',
            }}
          />
        )}

        {/* 2. True 3D Perspective Wind-Rippled Desert Sand Floor (no lines/rings) */}
        {isAncient && (
          <motion.div
            className="absolute inset-0"
            style={{ transformStyle: 'preserve-3d', opacity: floorOpacity }}
          >
            <div className="ancient-desert-sand" />
          </motion.div>
        )}

        {/* 3. Blurred Dust Veil & Drifting Dust Banks (swells in smoothly while scrolling to About and stays across all sections) */}
        {isAncient && (
          <motion.div
            className="absolute inset-0"
            style={{ opacity: dustVeilOpacity }}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 85% 65% at 50% 45%, color-mix(in srgb, var(--accent) 14%, transparent) 0%, color-mix(in srgb, var(--bg) 82%, black) 68%, var(--bg) 100%)',
              }}
            />

            {/* Transitional incoming dust cloud surge (soft radial gradient, zero GPU blur cost) */}
            <motion.div
              className="absolute -inset-12"
              style={{
                opacity: dustSurgeOpacity,
                background:
                  'radial-gradient(ellipse 85% 48% at 50% 54%, color-mix(in srgb, var(--accent-secondary) 18%, transparent) 0%, color-mix(in srgb, var(--accent) 9%, transparent) 42%, transparent 72%)',
              }}
            />

            {/* Lingering soft dust banks drifting gently with the wind */}
            {!reducedMotion && !isMobile && scrollZone !== 'home' && (
              <>
                <motion.div
                  className="absolute -inset-y-12 -left-[25%] w-[85%] rounded-full opacity-55 will-change-transform"
                  style={{
                    background:
                      'radial-gradient(ellipse at 50% 50%, color-mix(in srgb, var(--accent) 18%, transparent) 0%, color-mix(in srgb, var(--accent-secondary) 7%, transparent) 42%, transparent 70%)',
                  }}
                  animate={{ x: ['-6%', '18%', '-6%'], y: ['0%', '-4%', '0%'] }}
                  transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                  className="absolute -inset-y-10 -right-[20%] w-[75%] rounded-full opacity-45 will-change-transform"
                  style={{
                    background:
                      'radial-gradient(ellipse at 50% 50%, color-mix(in srgb, var(--accent-secondary) 15%, transparent) 0%, color-mix(in srgb, var(--accent) 7%, transparent) 45%, transparent 72%)',
                  }}
                  animate={{ x: ['6%', '-16%', '6%'], y: ['2%', '6%', '2%'] }}
                  transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
                />
              </>
            )}
          </motion.div>
        )}

        {isAncient ? (
          <>
            <span
              className="lightbeam"
              style={{ transform: 'translateZ(-120px) rotate(24deg)' }}
            />
            <span
              className="lightbeam opacity-30"
              style={{ left: '54%', transform: 'translateZ(60px) rotate(18deg)' }}
            />

            {/* 4a. Crisp 3D Wind-swept leaves and dust motes (Home) */}
            {!reducedMotion && !isMobile && scrollZone !== 'dust' && (
              <motion.div
                className="absolute inset-0"
                style={{ transformStyle: 'preserve-3d', opacity: crispParticlesOpacity }}
              >
                {particles.map((p) => (
                  <motion.div
                    key={`crisp-${p.id}`}
                    className="absolute left-0 will-change-transform"
                    style={{
                      top: p.top,
                      transformStyle: 'preserve-3d',
                    }}
                    initial={{ x: '-12vw', y: 0, z: p.depthZ, opacity: 0 }}
                    animate={{
                      x: ['-12vw', '112vw'],
                      y: [0, p.driftY * 0.45, -p.driftY * 0.25, p.driftY],
                      z: [p.depthZ, p.depthZ + 45, p.depthZ - 25, p.depthZ],
                      rotateX: p.kind === 'leaf' ? [0, p.rotateXEnd] : 0,
                      rotateY: p.kind === 'leaf' ? [0, p.rotateYEnd] : 0,
                      rotateZ: p.kind === 'leaf' ? [0, p.rotateZEnd] : 0,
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
                        style={{
                          filter:
                            p.depthZ < -100
                              ? 'blur(1px)'
                              : 'drop-shadow(0 0 6px var(--glow))',
                        }}
                      >
                        <path d="M19.5 4.5C13 4.5 7.5 8 5.2 14.2c-.6 1.6-.7 3.2-.5 4.8 1.6.2 3.2.1 4.8-.5C15.7 16.2 19.2 10.7 19.5 4.5Zm-11.2 11c2.5-3 5.6-5.5 8.9-7.1-2 2.8-4.5 5.4-7.4 7.5-.5-.1-1-.2-1.5-.4Z" />
                      </svg>
                    ) : (
                      <span
                        className="block rounded-full bg-accent"
                        style={{
                          width: p.size,
                          height: p.size,
                          boxShadow:
                            p.depthZ > 80
                              ? '0 0 12px var(--glow-hover)'
                              : '0 0 7px var(--glow)',
                          filter: p.depthZ < -100 ? 'blur(0.6px)' : undefined,
                        }}
                      />
                    )}
                  </motion.div>
                ))}
              </motion.div>
            )}

            {/* 4b. Softly blurred leaves & dust motes (About and all other sections) */}
            {!reducedMotion && !isMobile && scrollZone !== 'home' && (
              <motion.div
                className="absolute inset-0 blur-[2px]"
                style={{ opacity: blurredParticlesOpacity }}
              >
                {particles.slice(0, 12).map((p) => (
                  <motion.div
                    key={`blur-${p.id}`}
                    className="absolute left-0 will-change-transform"
                    style={{ top: p.top }}
                    initial={{ x: '-12vw', y: 0, opacity: 0 }}
                    animate={{
                      x: ['-12vw', '112vw'],
                      y: [0, p.driftY * 0.45, -p.driftY * 0.25, p.driftY],
                      rotate: p.kind === 'leaf' ? [0, p.rotateZEnd] : 0,
                      opacity: [0, p.opacity * 0.9, p.opacity * 0.9, 0],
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
                      >
                        <path d="M19.5 4.5C13 4.5 7.5 8 5.2 14.2c-.6 1.6-.7 3.2-.5 4.8 1.6.2 3.2.1 4.8-.5C15.7 16.2 19.2 10.7 19.5 4.5Zm-11.2 11c2.5-3 5.6-5.5 8.9-7.1-2 2.8-4.5 5.4-7.4 7.5-.5-.1-1-.2-1.5-.4Z" />
                      </svg>
                    ) : (
                      <span
                        className="block rounded-full bg-accent"
                        style={{
                          width: p.size + 1,
                          height: p.size + 1,
                          boxShadow: '0 0 10px var(--glow)',
                        }}
                      />
                    )}
                  </motion.div>
                ))}
              </motion.div>
            )}
          </>
        ) : (
          <span className="lightbeam opacity-30" />
        )}
      </motion.div>

      <span className="grain" />
      <span className="vignette" />
    </div>
  )
}
