import { motion, useReducedMotion } from 'framer-motion'
import { Lock, MapPin, Sparkles } from 'lucide-react'
import type { ProjectEntry } from '../../data/portfolioData'

export interface ProjectTimelineRailProps {
  projects: ProjectEntry[]
  activeId: string
  visible: boolean
  onSelect: (id: string) => void
}

/**
 * Fixed 10%-width left timeline rail visible while browsing the Projects section.
 * Features an animated vertical gold line with diamond crest icons for each project.
 */
export function ProjectTimelineRail({
  projects,
  activeId,
  visible,
  onSelect,
}: ProjectTimelineRailProps) {
  const reducedMotion = useReducedMotion()
  const activeIndex = Math.max(
    0,
    projects.findIndex((p) => p.id === activeId),
  )
  const progressPercent =
    projects.length > 1 ? (activeIndex / (projects.length - 1)) * 100 : 0

  return (
    <motion.aside
      aria-label="Project timeline navigation"
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        x: visible ? 0 : -24,
      }}
      transition={{ duration: reducedMotion ? 0.1 : 0.35, ease: [0.22, 1, 0.36, 1] }}
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
      className="fixed top-20 bottom-6 left-0 z-20 hidden w-[10vw] flex-col items-center justify-center lg:flex"
    >
      <div className="relative flex h-[min(70vh,540px)] w-full flex-col items-center justify-between py-4">
        {/* Base vertical track */}
        <div
          aria-hidden
          className="absolute top-6 bottom-6 left-1/2 w-[2px] -translate-x-1/2 rounded-full bg-accent/20"
        />

        {/* Active progress fill along the vertical line */}
        <motion.div
          aria-hidden
          className="absolute top-6 left-1/2 w-[2px] -translate-x-1/2 origin-top rounded-full bg-accent shadow-[0_0_12px_var(--glow-hover)]"
          animate={{ height: `calc((100% - 3rem) * ${progressPercent / 100})` }}
          transition={{ duration: reducedMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Flowing animated light pulse traveling down the vertical line */}
        {!reducedMotion && visible && (
          <div
            aria-hidden
            className="pointer-events-none absolute top-6 bottom-6 left-1/2 w-[4px] -translate-x-1/2 overflow-hidden"
          >
            <motion.span
              className="block h-16 w-full rounded-full bg-gradient-to-b from-transparent via-accent-secondary to-transparent opacity-85"
              animate={{ y: ['-100%', '720%'] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
            />
          </div>
        )}

        {/* Project Diamond Crest Nodes */}
        {projects.map((project, index) => {
          const isSelected = project.id === activeId
          const isUpcoming = project.status === 'upcoming'

          return (
            <div key={project.id} className="relative z-10 flex items-center justify-center">
              <motion.button
                type="button"
                disabled={isUpcoming}
                onClick={() => {
                  if (!isUpcoming) onSelect(project.id)
                }}
                whileHover={isUpcoming || reducedMotion ? undefined : { scale: 1.12 }}
                whileTap={isUpcoming || reducedMotion ? undefined : { scale: 0.94 }}
                aria-current={isSelected ? 'true' : undefined}
                aria-label={
                  isUpcoming
                    ? `${project.name} (Future Release)`
                    : `Jump to ${project.name}`
                }
                title={isUpcoming ? `${project.name} (Upcoming)` : project.name}
                className={`group relative flex items-center justify-center focus:outline-none ${
                  isUpcoming ? 'cursor-default opacity-55' : 'cursor-pointer'
                }`}
              >
                {/* Synchronization pulse ring on active project icon */}
                {isSelected && !reducedMotion && visible && (
                  <motion.span
                    aria-hidden
                    className="absolute size-11 rounded-full border border-accent-secondary"
                    animate={{ scale: [0.9, 1.55], opacity: [0.85, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                  />
                )}

                <div
                  className={`relative flex size-9 rotate-45 items-center justify-center rounded-sm border transition-all duration-300 ${
                    isSelected
                      ? 'border-fg bg-accent text-on-accent shadow-[0_0_20px_var(--glow-hover)]'
                      : isUpcoming
                        ? 'border-dashed border-accent/40 bg-bg/85 text-muted/70'
                        : 'border-accent/70 bg-bg/90 text-accent shadow-md group-hover:border-fg group-hover:bg-accent-soft'
                  }`}
                >
                  <div className="-rotate-45">
                    {isUpcoming ? (
                      <Lock className="size-3.5" aria-hidden />
                    ) : project.featured ? (
                      <Sparkles className="size-3.5" aria-hidden />
                    ) : (
                      <MapPin className="size-3.5" aria-hidden />
                    )}
                  </div>
                </div>

                {/* Compact Roman sequence & name tooltip on hover/active */}
                <span
                  className={`pointer-events-none absolute top-full mt-2.5 hidden rounded border px-1.5 py-0.5 text-[9px] font-semibold tracking-wider whitespace-nowrap uppercase backdrop-blur-md transition-all duration-200 xl:inline-flex xl:items-center xl:gap-1 ${
                    isSelected
                      ? 'border-accent bg-bg/95 text-fg opacity-100 shadow-md'
                      : 'border-accent/35 bg-bg/90 text-muted opacity-0 group-hover:opacity-100'
                  }`}
                >
                  {project.sequence && (
                    <span className="font-display text-accent">{project.sequence}</span>
                  )}
                  <span>{isUpcoming ? `Soon #${index - 2}` : project.name}</span>
                </span>
              </motion.button>
            </div>
          )
        })}
      </div>
    </motion.aside>
  )
}
