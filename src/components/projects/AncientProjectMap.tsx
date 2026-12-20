import { motion } from 'framer-motion'
import { Compass, Lock, MapPin, Sparkles } from 'lucide-react'
import type { ProjectEntry } from '../../data/portfolioData'

interface AncientProjectMapProps {
  projects: ProjectEntry[]
  selectedId: string
  onSelect: (id: string) => void
}

const COMBINED_WAVE_PATHWAY =
  'M 4,36 C 12,18 20,24 24,30 C 32,42 44,16 56,24 C 68,32 76,18 82,26 C 90,36 86,52 74,54 C 62,56 44,58 32,66 C 22,72 42,84 54,78 C 68,72 84,82 96,74'

export function AncientProjectMap({
  projects,
  selectedId,
  onSelect,
}: AncientProjectMapProps) {
  const selectedProject =
    projects.find((p) => p.id === selectedId) ?? projects[0]

  return (
    <div
      className="glass relative flex h-[460px] w-full flex-col overflow-hidden rounded-2xl border border-accent/40 shadow-[0_24px_60px_rgba(0,0,0,0.22)] sm:h-[520px]"
      role="region"
      aria-label="Interactive Ancient Project Map"
    >
      {/* Inner ornate double frame */}
      <div className="pointer-events-none absolute inset-2 z-20 rounded-xl border border-accent/20" />

      {/* Ornate Corner Filigree */}
      <div className="pointer-events-none absolute top-2 left-2 z-20 size-5 border-t-2 border-l-2 border-accent/70" />
      <div className="pointer-events-none absolute top-2 right-2 z-20 size-5 border-t-2 border-r-2 border-accent/70" />
      <div className="pointer-events-none absolute bottom-2 left-2 z-20 size-5 border-b-2 border-l-2 border-accent/70" />
      <div className="pointer-events-none absolute right-2 bottom-2 z-20 size-5 border-r-2 border-b-2 border-accent/70" />

      {/* Aged Parchment / Obsidian Atmospheric Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-accent/5"
      />

      {/* Animated Animus / Eagle-Vision Scanline */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 z-10 h-24 bg-gradient-to-b from-transparent via-accent/10 to-transparent"
        animate={{ y: ['-20%', '520%'] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
      />

      {/* SVG Cartography Layer: Contours, Rhumb Lines & Routes */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden
      >
        {/* Latitude / Longitude Grid */}
        <g stroke="#C5A059" strokeOpacity="0.08" strokeWidth="0.18">
          <line x1="20" y1="0" x2="20" y2="100" />
          <line x1="40" y1="0" x2="40" y2="100" />
          <line x1="60" y1="0" x2="60" y2="100" />
          <line x1="80" y1="0" x2="80" y2="100" />
          <line x1="0" y1="25" x2="100" y2="25" />
          <line x1="0" y1="50" x2="100" y2="50" />
          <line x1="0" y1="75" x2="100" y2="75" />
        </g>

        {/* Rhumb Lines radiating from center */}
        <g stroke="#C5A059" strokeOpacity="0.09" strokeWidth="0.15" strokeDasharray="0.8 0.8">
          <line x1="50" y1="50" x2="0" y2="0" />
          <line x1="50" y1="50" x2="100" y2="0" />
          <line x1="50" y1="50" x2="0" y2="100" />
          <line x1="50" y1="50" x2="100" y2="100" />
          <circle cx="50" cy="50" r="22" fill="none" />
          <circle cx="50" cy="50" r="38" fill="none" />
        </g>

        {/* Topographic Contour Shapes */}
        <g fill="none" stroke="#C5A059" strokeOpacity="0.14" strokeWidth="0.22">
          <path d="M 10,35 Q 25,18 42,26 T 72,22 T 92,38" />
          <path d="M 8,55 Q 28,44 48,54 T 82,48 T 96,64" />
          <path d="M 14,76 Q 34,64 56,74 T 88,70" />
        </g>

        {/* Combined Continuous Animated Wave Pathway */}
        <motion.path
          d={COMBINED_WAVE_PATHWAY}
          fill="none"
          stroke="#C5A059"
          strokeOpacity={0.38}
          strokeWidth={0.42}
          strokeDasharray="1.8 1.4"
          initial={{ strokeDashoffset: 0 }}
          animate={{ strokeDashoffset: -16 }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </svg>

      {/* Top HUD Bar */}
      <div className="relative z-20 flex items-center justify-between border-b border-accent/20 bg-bg/75 px-4 py-2.5 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <Compass className="size-4 text-accent" aria-hidden />
          <span className="font-display text-xs font-semibold tracking-[0.22em] text-fg uppercase">
            Cartographia · Memory Map
          </span>
        </div>

        {/* Rotating Compass Rose Badge */}
        <div className="flex items-center gap-2">
          <span className="hidden text-[10px] tracking-[0.18em] text-muted uppercase sm:inline">
            {selectedProject?.region ?? 'Unknown Region'}
          </span>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            className="flex size-6 items-center justify-center rounded-full border border-accent/45 bg-accent-soft"
            aria-hidden
          >
            <Compass className="size-3.5 text-accent" />
          </motion.div>
        </div>
      </div>

      {/* Interactive Map Pins Area */}
      <div className="relative z-20 flex-1">
        {projects.map((project, index) => {
          const pos = project.mapPosition ?? { x: 25 + index * 15, y: 50 }
          const isSelected = project.id === selectedId
          const isUpcoming = project.status === 'upcoming'

          return (
            <motion.button
              key={project.id}
              type="button"
              onClick={() => {
                if (!isUpcoming) onSelect(project.id)
              }}
              disabled={isUpcoming}
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              className={`group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none ${
                isUpcoming
                  ? 'z-10 cursor-default opacity-75'
                  : isSelected
                    ? 'z-30 cursor-pointer'
                    : 'z-20 cursor-pointer hover:z-30'
              }`}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: isUpcoming ? 0.75 : 1, scale: 1 }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              whileHover={isUpcoming ? undefined : { scale: 1.08 }}
              whileTap={isUpcoming ? undefined : { scale: 0.96 }}
              aria-pressed={isUpcoming ? undefined : isSelected}
              aria-label={
                isUpcoming
                  ? `${project.name} (Future Location)`
                  : `Select ${project.name}`
              }
            >
              <div className="relative flex flex-col items-center">
                {/* Expanding Synchronization Pulse Ring for Selected Node */}
                {isSelected && (
                  <>
                    <motion.span
                      aria-hidden
                      className="absolute top-1/2 left-1/2 size-11 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#E5C478]"
                      animate={{ scale: [0.9, 1.9], opacity: [0.85, 0] }}
                      transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        ease: 'easeOut',
                      }}
                    />
                    <motion.span
                      aria-hidden
                      className="absolute top-1/2 left-1/2 size-11 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C5A059]/20 blur-sm"
                      animate={{ scale: [1, 1.35, 1] }}
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                  </>
                )}

                {/* Diamond Crest Marker */}
                <div
                  className={`relative flex size-10 rotate-45 items-center justify-center rounded-sm border transition-all duration-300 ${
                    isSelected
                      ? 'border-fg bg-accent text-on-accent shadow-[0_0_20px_rgba(197,160,89,0.55)]'
                      : isUpcoming
                        ? 'border-dashed border-accent/45 bg-bg/85 text-muted/80'
                        : 'border-accent/75 bg-bg/90 text-accent shadow-md group-hover:border-fg group-hover:bg-accent-soft'
                  }`}
                >
                  <div className="-rotate-45">
                    {isUpcoming ? (
                      <Lock className="size-4" aria-hidden />
                    ) : project.featured ? (
                      <Sparkles className="size-4" aria-hidden />
                    ) : (
                      <MapPin className="size-4" aria-hidden />
                    )}
                  </div>
                </div>

                {/* Project Name Label */}
                <div
                  className={`mt-2.5 flex items-center gap-1.5 rounded border px-2 py-0.5 text-[11px] font-medium tracking-wide whitespace-nowrap backdrop-blur-md transition-all duration-200 ${
                    isSelected
                      ? 'border-accent bg-bg/95 text-fg shadow-md'
                      : isUpcoming
                        ? 'border-accent/25 bg-bg/80 text-muted/80'
                        : 'border-accent/40 bg-bg/90 text-fg/90 group-hover:border-accent'
                  }`}
                >
                  {project.sequence && (
                    <span className="font-display text-[10px] font-bold text-accent">
                      {project.sequence}
                    </span>
                  )}
                  <span>{project.name}</span>
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>

      {/* Bottom Legend & Coordinates */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 border-t border-accent/20 bg-bg/80 px-4 py-2 text-[11px] text-muted backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rotate-45 bg-accent" />
            Synchronized
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rotate-45 border border-dashed border-accent/60" />
            Uncharted (Future)
          </span>
        </div>
        <span className="font-mono text-[10px] text-accent/80">
          {selectedProject?.mapPosition
            ? `${selectedProject.mapPosition.x}°N · ${selectedProject.mapPosition.y}°E`
            : '00°N · 00°E'}
        </span>
      </div>
    </div>
  )
}
