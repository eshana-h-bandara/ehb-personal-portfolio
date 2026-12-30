import { AnimatePresence, motion, useIsPresent } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ancientAmbientAudio } from '../audio/ancientAmbientAudio'
import { ProjectShowcaseCard } from '../components/projects/ProjectShowcaseCard'
import { ProjectTimelineRail } from '../components/projects/ProjectTimelineRail'
import { MorphHeading } from '../components/transitions/MorphHeading'
import { MorphWords } from '../components/transitions/MorphWords'
import { PROJECTS_DATA } from '../data/portfolioData'

export function ProjectsPage() {
  const isPresent = useIsPresent()
  const sectionRef = useRef<HTMLElement | null>(null)
  const completedProjects = PROJECTS_DATA.entries.filter((p) => p.status !== 'upcoming')
  const [selectedId, setSelectedId] = useState<string>(completedProjects[0]?.id ?? 'bizshare')
  const [railVisible, setRailVisible] = useState(false)

  const selectedIndex = Math.max(
    0,
    completedProjects.findIndex((p) => p.id === selectedId),
  )
  const selectedProject = completedProjects[selectedIndex] ?? completedProjects[0]

  // Show the fixed left rail (desktop) & floating switcher (mobile) while #projects is in view
  useEffect(() => {
    const updateVisibility = () => {
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      setRailVisible(rect.top <= vh * 0.55 && rect.bottom >= vh * 0.35)
    }

    let rafId = 0
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0
          updateVisibility()
        })
      }
    }

    updateVisibility()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  // Preload project images once Projects approaches or enters view so card switching is instant
  useEffect(() => {
    if (!railVisible) return
    for (const project of completedProjects) {
      for (const img of project.images) {
        const pre = new Image()
        pre.decoding = 'async'
        pre.src = img.src
      }
    }
  }, [completedProjects, railVisible])

  const handleSelectProject = (id: string) => {
    setSelectedId(id)
    ancientAmbientAudio.playMapSelectSound()
    const sectionEl = sectionRef.current
    if (sectionEl) {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const top = Math.max(0, sectionEl.getBoundingClientRect().top + window.scrollY)
      window.scrollTo({
        top,
        behavior: reducedMotion ? 'auto' : 'smooth',
      })
    }
  }

  const handleStepProject = (delta: -1 | 1) => {
    if (completedProjects.length === 0) return
    const nextIndex = (selectedIndex + delta + completedProjects.length) % completedProjects.length
    const nextProject = completedProjects[nextIndex]
    if (nextProject) handleSelectProject(nextProject.id)
  }

  return (
    <motion.section
      ref={sectionRef}
      id={isPresent ? 'projects' : undefined}
      aria-labelledby={isPresent ? 'projects-title' : undefined}
      initial="enter"
      whileInView="center"
      viewport={{ once: true, amount: 'some' }}
      className="relative flex min-h-dvh w-full scroll-mt-2 items-center px-5 pt-16 pb-24 sm:px-8 sm:pt-20 sm:pb-24 lg:px-0 lg:py-24"
    >
      {/* Fixed Left 10% Page-View Animated Vertical Rail with Project Icons (Desktop) */}
      <ProjectTimelineRail
        projects={PROJECTS_DATA.entries}
        activeId={selectedProject?.id ?? selectedId}
        visible={railVisible}
        onSelect={handleSelectProject}
      />

      {/* Fixed Floating Mobile/Tablet Project Switcher (usable anywhere inside Projects) */}
      <motion.div
        aria-label="Mobile project switcher"
        initial={false}
        animate={{
          opacity: railVisible ? 1 : 0,
          y: railVisible ? 0 : 16,
        }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        style={{ pointerEvents: railVisible ? 'auto' : 'none' }}
        className="fixed inset-x-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-20 mx-auto flex max-w-md items-center justify-between gap-1.5 rounded-full border border-accent/45 bg-bg/92 p-1.5 shadow-[0_12px_32px_var(--shadow)] backdrop-blur-md lg:hidden"
      >
        <button
          type="button"
          onClick={() => handleStepProject(-1)}
          aria-label="Previous project"
          className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-accent/35 bg-accent-soft text-accent transition hover:border-accent"
        >
          <ChevronLeft className="size-4" aria-hidden />
        </button>

        <div className="no-scrollbar flex min-w-0 flex-1 items-center justify-center gap-1 overflow-x-auto">
          {completedProjects.map((project) => {
            const active = selectedProject?.id === project.id
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => handleSelectProject(project.id)}
                aria-pressed={active}
                className={`cursor-pointer truncate rounded-full px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap transition ${
                  active
                    ? 'bg-accent text-on-accent shadow-[0_0_12px_var(--glow)]'
                    : 'text-muted hover:text-fg'
                }`}
              >
                {project.sequence ? `${project.sequence}. ` : ''}
                {project.name}
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={() => handleStepProject(1)}
          aria-label="Next project"
          className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-accent/35 bg-accent-soft text-accent transition hover:border-accent"
        >
          <ChevronRight className="size-4" aria-hidden />
        </button>
      </motion.div>

      {/* Main 80% Page-View Single Project Card Container */}
      <div className="mx-auto w-full text-center [--heading-justify:center] lg:ml-[14vw] lg:w-[80vw]">
        <MorphHeading id={isPresent ? 'projects-title' : undefined} text={PROJECTS_DATA.heading} />

        <p className="mx-auto mt-3 max-w-2xl text-base text-muted sm:text-lg">
          <MorphWords text={PROJECTS_DATA.intro} />
        </p>

        <div className="mt-6">
          <AnimatePresence mode="wait" initial={false}>
            {selectedProject && (
              <motion.div
                key={selectedProject.id}
                initial={{ opacity: 0, y: 14, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.99 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectShowcaseCard project={selectedProject} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  )
}
