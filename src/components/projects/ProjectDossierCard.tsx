import { AnimatePresence, motion } from 'framer-motion'
import {
  CodeXml,
  Compass,
  ExternalLink,
  FolderKanban,
  Lock,
  Star,
} from 'lucide-react'
import { LinkButton } from '../common/Button'
import type { ProjectEntry } from '../../data/portfolioData'

interface ProjectDossierCardProps {
  project: ProjectEntry
  compact?: boolean
}

export function ProjectDossierCard({ project, compact = false }: ProjectDossierCardProps) {
  const isUpcoming = project.status === 'upcoming'

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.article
        key={project.id}
        initial={{ opacity: 0, x: -18, filter: 'blur(4px)' }}
        animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, x: 14, filter: 'blur(4px)' }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`glass relative flex h-full flex-col overflow-hidden rounded-2xl border border-accent/40 bg-(--glass-strong) text-left shadow-lg ${
          compact ? 'p-4' : 'p-5 sm:p-6'
        }`}
      >
        {/* Ornate Corner Filigree */}
        <div className="pointer-events-none absolute top-2 left-2 size-4 border-t-2 border-l-2 border-accent/70" />
        <div className="pointer-events-none absolute top-2 right-2 size-4 border-t-2 border-r-2 border-accent/70" />
        <div className="pointer-events-none absolute bottom-2 left-2 size-4 border-b-2 border-l-2 border-accent/70" />
        <div className="pointer-events-none absolute right-2 bottom-2 size-4 border-r-2 border-b-2 border-accent/70" />

        {/* Subtle Top Gold Glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-accent/10 to-transparent"
        />

        {/* Newspaper Masthead Header */}
        <div className="relative z-10">
          <div className="flex items-center justify-between border-y-2 border-accent/45 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-accent uppercase">
            <span>The Archive Chronicle</span>
            <span>
              {project.sequence ? `Vol. ${project.sequence}` : 'Special Edition'}
            </span>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted">
            <span className="inline-flex items-center gap-1.5 font-medium">
              {isUpcoming ? (
                <Lock aria-hidden className="size-3 text-accent" />
              ) : (
                <FolderKanban aria-hidden className="size-3 text-accent" />
              )}
              {project.region ?? 'Unknown Region'}
            </span>

            <div className="flex flex-wrap items-center gap-1.5">
              {project.featured && (
                <span className="inline-flex items-center gap-1 rounded border border-accent/60 bg-accent px-2 py-0.5 text-[10px] font-semibold tracking-wider text-on-accent uppercase">
                  <Star aria-hidden className="size-2.5" />
                  Front Page
                </span>
              )}
              {project.context && (
                <span className="rounded border border-accent/30 bg-accent-soft px-2 py-0.5 text-[10px] font-medium tracking-wider text-muted uppercase">
                  {project.context}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Broadsheet Headline & Subhead */}
        <div className={`relative z-10 border-b border-accent/30 ${compact ? 'mt-3 pb-2.5' : 'mt-4 pb-3.5'}`}>
          <h2 className={`font-display font-bold tracking-tight text-fg ${compact ? 'text-2xl' : 'text-3xl sm:text-4xl'}`}>
            {project.name}
          </h2>
          <p className="mt-1 font-display text-sm font-semibold italic tracking-wide text-accent">
            — {project.subtitle} —
          </p>
        </div>

        {/* Editorial Lead with Drop-Cap */}
        <p
          className={`relative z-10 leading-relaxed text-muted ${
            compact
              ? 'mt-2.5 text-xs'
              : 'mt-3.5 text-sm first-letter:float-left first-letter:mr-2.5 first-letter:font-display first-letter:text-4xl first-letter:font-bold first-letter:leading-none first-letter:text-accent'
          }`}
        >
          {project.description}
        </p>

        {/* Features List */}
        {!compact && (
          <ul className="relative z-10 mt-4 space-y-2 border-t border-accent/15 pt-4 text-xs leading-relaxed text-fg/90">
            {project.features.map((feature, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + idx * 0.05, duration: 0.25 }}
                className="flex gap-2.5"
              >
                <span
                  aria-hidden
                  className="mt-1.5 size-1.5 shrink-0 rotate-45 bg-accent"
                />
                <span>{feature}</span>
              </motion.li>
            ))}
          </ul>
        )}

        {/* Footer: Technologies & Action Buttons */}
        <div className="relative z-10 mt-auto pt-5">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded border border-accent/30 bg-accent-soft px-2.5 py-0.5 text-[11px] font-medium text-fg/90"
              >
                {tech}
              </span>
            ))}
          </div>

          {isUpcoming ? (
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-dashed border-accent/35 bg-accent-soft px-3.5 py-2.5 text-xs text-muted">
              <Compass className="size-4 shrink-0 text-accent" aria-hidden />
              <span>
                This viewpoint is uncharted. Synchronization will unlock in a
                future release.
              </span>
            </div>
          ) : (
            <div className="mt-4 flex flex-wrap gap-2">
              <LinkButton
                variant="secondary"
                href={project.githubUrl}
                target={project.githubUrl ? '_blank' : undefined}
                rel={project.githubUrl ? 'noopener noreferrer' : undefined}
                className="min-h-9 border-accent/40 px-3.5 text-xs"
              >
                <CodeXml aria-hidden className="size-3.5" />
                GitHub Repo
              </LinkButton>
              <LinkButton
                href={project.liveUrl}
                target={project.liveUrl ? '_blank' : undefined}
                rel={project.liveUrl ? 'noopener noreferrer' : undefined}
                className="min-h-9 px-3.5 text-xs"
              >
                <ExternalLink aria-hidden className="size-3.5" />
                View Application
              </LinkButton>
            </div>
          )}
        </div>
      </motion.article>
    </AnimatePresence>
  )
}
