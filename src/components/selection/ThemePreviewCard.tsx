import { motion, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'
import type { ExperienceThemeId, ThemeConfig } from '../../themes/theme.types'

export interface ThemePreviewCardProps {
  theme: ThemeConfig
  selected: boolean
  onSelect: () => void
}

const MONOLITH_GLOW: Record<ExperienceThemeId, { stroke: string; glow: string; ring: string }> = {
  ancient: {
    stroke: '#E5B96B',
    glow: 'rgba(229, 185, 107, 0.72)',
    ring: 'rgba(229, 185, 107, 0.38)',
  },
  professional: {
    stroke: '#F5EFE2',
    glow: 'rgba(245, 239, 226, 0.68)',
    ring: 'rgba(245, 239, 226, 0.34)',
  },
  futuristic: {
    stroke: '#67C8FF',
    glow: 'rgba(56, 189, 248, 0.82)',
    ring: 'rgba(56, 189, 248, 0.42)',
  },
}

function MonolithEmblem({ id, stroke, glow }: { id: ExperienceThemeId; stroke: string; glow: string }) {
  const filter = `drop-shadow(0 0 10px ${glow}) drop-shadow(0 0 22px ${glow})`

  if (id === 'ancient') {
    return (
      <svg
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden
        className="size-24 sm:size-28"
        style={{ filter }}
      >
        {/* Main sail */}
        <path
          d="M62 18 L62 80 L28 80 Q44 50 62 18 Z"
          stroke={stroke}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Secondary foresail */}
        <path
          d="M62 24 C82 40 90 60 88 80 L62 80"
          stroke={stroke}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Hull */}
        <path
          d="M20 84 Q60 92 98 84 Q88 97 60 98 Q32 97 20 84 Z"
          stroke={stroke}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Water ripples */}
        <path
          d="M16 104 Q32 99 48 104 T80 104 T106 103"
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.8"
        />
      </svg>
    )
  }

  if (id === 'professional') {
    return (
      <svg
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden
        className="size-24 sm:size-28"
        style={{ filter }}
      >
        {/* Calligraphic flourish 'f' */}
        <path
          d="M84 22 C73 16 62 24 58 46 L52 78 C48 98 38 108 26 101"
          stroke={stroke}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M42 58 L73 53"
          stroke={stroke}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden
      className="size-24 sm:size-28"
      style={{ filter }}
    >
      {/* Outer glowing circle */}
      <circle cx="60" cy="60" r="36" stroke={stroke} strokeWidth="2.8" />
      {/* Inner vertical core line */}
      <line
        x1="60"
        y1="38"
        x2="60"
        y2="82"
        stroke={stroke}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function ThemePreviewCard({ theme, selected, onSelect }: ThemePreviewCardProps) {
  const reducedMotion = useReducedMotion()
  const palette = MONOLITH_GLOW[theme.id]

  return (
    <div className="relative flex flex-col items-center">
      <motion.button
        type="button"
        onClick={onSelect}
        aria-pressed={selected}
        whileHover={reducedMotion ? undefined : { y: -6 }}
        whileTap={reducedMotion ? undefined : { scale: 0.985 }}
        className={`group relative flex h-[300px] w-full max-w-[235px] cursor-pointer flex-col items-center justify-between overflow-hidden rounded-sm border px-5 py-6 text-center transition-all duration-300 sm:h-[330px] ${
          selected ? 'scale-[1.03]' : 'opacity-85 hover:opacity-100'
        }`}
        style={{
          background:
            'linear-gradient(155deg, rgba(38, 35, 32, 0.94) 0%, rgba(15, 14, 14, 0.98) 55%, rgba(8, 8, 9, 1) 100%)',
          borderColor: selected ? palette.stroke : 'rgba(255, 255, 255, 0.14)',
          boxShadow: selected
            ? `0 22px 50px rgba(0, 0, 0, 0.85), 0 0 28px ${palette.ring}, inset 0 1px 0 rgba(255,255,255,0.22)`
            : '0 18px 40px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255,255,255,0.1)',
        }}
      >
        {/* Subtle stone grain overlay */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-25 mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />

        {/* Subtle beveled top & side edge highlight */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/35 to-transparent"
        />

        {/* Selected badge */}
        <div className="relative z-10 flex w-full items-center justify-between">
          <span
            className="text-[10px] font-semibold tracking-[0.22em] uppercase"
            style={{ color: selected ? palette.stroke : 'rgba(255,255,255,0.45)' }}
          >
            {selected ? 'Selected' : 'Experience'}
          </span>
          <span
            aria-hidden
            className="flex size-5 items-center justify-center rounded-full border transition-colors"
            style={{
              borderColor: selected ? palette.stroke : 'rgba(255,255,255,0.2)',
              backgroundColor: selected ? palette.stroke : 'transparent',
              color: '#0b0b0c',
            }}
          >
            {selected && <Check className="size-3.5 stroke-[2.8]" />}
          </span>
        </div>

        {/* Center glowing monolith emblem */}
        <div className="relative z-10 my-auto flex items-center justify-center">
          <MonolithEmblem id={theme.id} stroke={palette.stroke} glow={palette.glow} />
        </div>

        {/* Monolith footer title */}
        <div className="relative z-10 w-full border-t border-white/10 pt-3">
          <h2
            className="text-lg font-bold tracking-wide text-white sm:text-xl"
            style={{ fontFamily: theme.fontDisplay }}
          >
            {theme.name}
          </h2>
          <p className="mt-0.5 text-[11px] text-white/60">{theme.subtitle}</p>
        </div>
      </motion.button>

      {/* Concentric glowing floor rings beneath each monolith */}
      <div
        aria-hidden
        className="pointer-events-none -mt-3 flex h-8 w-56 items-center justify-center"
      >
        <div
          className="h-5 w-48 rounded-full border transition-all duration-300"
          style={{
            borderColor: selected ? palette.stroke : palette.ring,
            boxShadow: selected ? `0 0 22px ${palette.glow}` : `0 0 12px ${palette.ring}`,
            transform: 'perspective(120px) rotateX(68deg)',
          }}
        />
      </div>
    </div>
  )
}
