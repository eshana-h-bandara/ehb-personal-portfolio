import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CodeXml,
  ExternalLink,
  Eye,
  FolderKanban,
  Maximize2,
  Monitor,
  Smartphone,
  Star,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import type { ProjectEntry } from '../../data/portfolioData'
import { LinkButton } from '../common/Button'

export interface ProjectShowcaseCardProps {
  project: ProjectEntry
}

const PLATFORM_LABELS: Record<ProjectEntry['platform'], string> = {
  mobile: 'Mobile Application',
  web: 'Web Application',
  desktop: 'Desktop Application',
}

export function ProjectShowcaseCard({ project }: ProjectShowcaseCardProps) {
  const [imageIndex, setImageIndex] = useState(0)
  const [fitMode, setFitMode] = useState<'contain' | 'cover'>('contain')
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const images = project.images
  const safeIndex = images.length > 0 ? imageIndex % images.length : 0
  const currentImage = images[safeIndex]
  const isMobileApp = project.platform === 'mobile'

  const goPrev = () => {
    if (images.length <= 1) return
    setImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const goNext = () => {
    if (images.length <= 1) return
    setImageIndex((prev) => (prev + 1) % images.length)
  }

  useEffect(() => {
    if (!lightboxOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false)
      else if (e.key === 'ArrowLeft') setImageIndex((prev) => (prev - 1 + images.length) % Math.max(1, images.length))
      else if (e.key === 'ArrowRight') setImageIndex((prev) => (prev + 1) % Math.max(1, images.length))
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [images.length, lightboxOpen])

  return (
    <>
      <article
        id={`project-card-${project.id}`}
        data-project-id={project.id}
        className="glass relative scroll-mt-24 overflow-hidden rounded-2xl border border-accent/40 bg-(--glass-strong) p-5 text-left shadow-lg sm:p-6 lg:p-7"
      >
        {/* Ornate Corner Filigree */}
        <div className="pointer-events-none absolute top-2 left-2 size-4 border-t-2 border-l-2 border-accent/70" />
        <div className="pointer-events-none absolute top-2 right-2 size-4 border-t-2 border-r-2 border-accent/70" />
        <div className="pointer-events-none absolute bottom-2 left-2 size-4 border-b-2 border-l-2 border-accent/70" />
        <div className="pointer-events-none absolute right-2 bottom-2 size-4 border-r-2 border-b-2 border-accent/70" />

        {/* Top Gold Glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-accent/10 to-transparent"
        />

        {/* Upper Section: Left Photo (vertical for mobile, horizontal for web/desktop) + Right Software Name & Summary */}
        <div
          className={`relative z-10 flex flex-col gap-6 md:flex-row md:items-start ${
            isMobileApp ? 'md:gap-7' : 'md:gap-6'
          }`}
        >
          {/* Left Upper Photo Gallery */}
          <div className={`shrink-0 ${isMobileApp ? 'mx-auto w-44 sm:w-48 md:mx-0 md:w-52' : 'w-full md:w-[46%]'}`}>
            <div
              className={`group relative overflow-hidden rounded-xl border border-accent/45 bg-bg/90 shadow-[0_14px_34px_var(--shadow)] ${
                isMobileApp ? 'aspect-[9/17]' : 'aspect-[16/9]'
              }`}
            >
              {currentImage ? (
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={`${project.id}-${safeIndex}-${fitMode}`}
                    src={currentImage.src}
                    alt={currentImage.alt}
                    decoding="async"
                    initial={{ opacity: 0.75 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.5 }}
                    transition={{ duration: 0.16 }}
                    onClick={() => setLightboxOpen(true)}
                    className={`h-full w-full cursor-zoom-in transition-transform duration-300 group-hover:scale-[1.02] ${
                      fitMode === 'cover' ? 'object-cover object-top' : 'object-contain'
                    }`}
                  />
                </AnimatePresence>
              ) : (
                <div className="flex h-full w-full items-center justify-center text-xs text-muted">
                  Preview unavailable
                </div>
              )}

              {/* Prev / Next arrows when multiple images are available */}
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous project image"
                    className="absolute top-1/2 left-2 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-accent/50 bg-bg/85 text-fg shadow-md backdrop-blur-sm transition hover:border-accent hover:text-accent"
                  >
                    <ChevronLeft className="size-4" aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next project image"
                    className="absolute top-1/2 right-2 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-accent/50 bg-bg/85 text-fg shadow-md backdrop-blur-sm transition hover:border-accent hover:text-accent"
                  >
                    <ChevronRight className="size-4" aria-hidden />
                  </button>
                </>
              )}

              {/* View controls overlay (Fit/Fill toggle & Lightbox Expand) */}
              <div className="absolute right-2 bottom-2 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setFitMode((m) => (m === 'contain' ? 'cover' : 'contain'))}
                  title={fitMode === 'contain' ? 'Fill frame' : 'Fit entire screenshot'}
                  aria-label="Change photo fit view"
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-accent/45 bg-bg/85 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-fg uppercase backdrop-blur-sm transition hover:border-accent hover:text-accent"
                >
                  <Eye className="size-3" aria-hidden />
                  {fitMode === 'contain' ? 'Fill' : 'Fit'}
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  title="Open full view"
                  aria-label="Open full-size image view"
                  className="flex size-7 cursor-pointer items-center justify-center rounded-full border border-accent/45 bg-bg/85 text-fg backdrop-blur-sm transition hover:border-accent hover:text-accent"
                >
                  <Maximize2 className="size-3.5" aria-hidden />
                </button>
              </div>
            </div>

            {/* Image switcher dots & caption bar (supports 1 or many images) */}
            <div className="mt-2.5 flex items-center justify-between gap-2 px-0.5 text-[11px] text-muted">
              <span className="truncate">
                {currentImage?.caption ?? `${project.name} Preview`}
              </span>
              <div className="flex shrink-0 items-center gap-1.5">
                {images.length > 1 &&
                  images.map((img, idx) => (
                    <button
                      key={`${img.src}-${idx}`}
                      type="button"
                      onClick={() => setImageIndex(idx)}
                      aria-label={`View image ${idx + 1} of ${images.length}`}
                      aria-current={idx === safeIndex ? 'true' : undefined}
                      className={`h-2 cursor-pointer rounded-full transition-all ${
                        idx === safeIndex
                          ? 'w-5 bg-accent'
                          : 'w-2 bg-accent/35 hover:bg-accent/65'
                      }`}
                    />
                  ))}
                <span className="font-mono text-[10px] text-accent">
                  {images.length > 0 ? `${safeIndex + 1}/${images.length}` : '0/0'}
                </span>
              </div>
            </div>
          </div>

          {/* Right Upper Side: Software Name, Platform, Overview, Tech & Actions */}
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-accent/30 pb-2.5 text-[11px] font-semibold tracking-[0.18em] text-accent uppercase">
              <span className="inline-flex items-center gap-1.5">
                {isMobileApp ? (
                  <Smartphone className="size-3.5" aria-hidden />
                ) : (
                  <Monitor className="size-3.5" aria-hidden />
                )}
                {PLATFORM_LABELS[project.platform]}
              </span>

              <div className="flex flex-wrap items-center gap-1.5">
                {project.featured && (
                  <span className="inline-flex items-center gap-1 rounded border border-accent/60 bg-accent px-2 py-0.5 text-[10px] font-semibold tracking-wider text-on-accent uppercase">
                    <Star aria-hidden className="size-2.5" />
                    Featured
                  </span>
                )}
                {project.context && (
                  <span className="rounded border border-accent/30 bg-accent-soft px-2 py-0.5 text-[10px] font-medium tracking-wider text-muted uppercase">
                    {project.context}
                  </span>
                )}
                {project.sequence && (
                  <span className="inline-flex items-center gap-1 text-[10px] text-muted">
                    <FolderKanban className="size-3 text-accent" aria-hidden />
                    Vol. {project.sequence}
                  </span>
                )}
              </div>
            </div>

            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-fg sm:text-4xl">
              {project.name}
            </h2>
            <p className="mt-1 font-display text-base font-semibold italic tracking-wide text-accent">
              — {project.subtitle} —
            </p>

            <p className="mt-3 text-sm leading-relaxed text-muted">
              {project.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-accent/30 bg-accent-soft px-2.5 py-0.5 text-[11px] font-medium text-fg/90"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <LinkButton
                variant="secondary"
                href={project.githubUrl}
                target={project.githubUrl ? '_blank' : undefined}
                rel={project.githubUrl ? 'noopener noreferrer' : undefined}
                className="min-h-9 border-accent/40 px-4 text-xs"
              >
                <CodeXml aria-hidden className="size-3.5" />
                GitHub Repo
              </LinkButton>
              <LinkButton
                href={project.liveUrl}
                target={project.liveUrl ? '_blank' : undefined}
                rel={project.liveUrl ? 'noopener noreferrer' : undefined}
                className="min-h-9 px-4 text-xs"
              >
                <ExternalLink aria-hidden className="size-3.5" />
                View Application
              </LinkButton>
            </div>
          </div>
        </div>

        {/* Lower Details: Problem, Solution & Key Features */}
        <div className="relative z-10 mt-6 space-y-4 border-t border-accent/25 pt-5">
          <div className="grid gap-3.5 md:grid-cols-2">
            <div className="rounded-xl border border-accent/25 bg-(--glass) p-4">
              <h3 className="flex items-center gap-2 font-display text-sm font-bold tracking-wider text-accent uppercase">
                <AlertCircle className="size-4 shrink-0" aria-hidden />
                Problem
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-fg/90 sm:text-sm">
                {project.problem}
              </p>
            </div>

            <div className="rounded-xl border border-accent/35 bg-accent-soft p-4">
              <h3 className="flex items-center gap-2 font-display text-sm font-bold tracking-wider text-accent uppercase">
                <CheckCircle2 className="size-4 shrink-0" aria-hidden />
                Solution
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-fg/95 sm:text-sm">
                {project.solution}
              </p>
            </div>
          </div>

          {project.features.length > 0 && (
            <ul className="grid gap-x-6 gap-y-2 pt-1 text-xs leading-relaxed text-fg/90 sm:grid-cols-2">
              {project.features.map((feature, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <span
                    aria-hidden
                    className="mt-1.5 size-1.5 shrink-0 rotate-45 bg-accent"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </article>

      {/* Full-screen gallery lightbox modal for inspecting & switching project images */}
      {lightboxOpen &&
        currentImage &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${project.name} gallery preview`}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="glass-strong relative flex max-h-[90dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-accent/45 p-4 sm:p-6"
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-bold text-fg">
                    {project.name}
                    <span className="ml-2 text-xs font-normal text-muted">
                      {currentImage.caption ?? ''}
                    </span>
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close full image view"
                  className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-accent/40 bg-bg/80 text-fg transition hover:border-accent hover:text-accent"
                >
                  <X className="size-4" aria-hidden />
                </button>
              </div>

              <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl bg-black/40 p-2">
                <img
                  src={currentImage.src}
                  alt={currentImage.alt}
                  className="max-h-[72dvh] w-auto max-w-full rounded-lg object-contain"
                />

                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous project image"
                      className="absolute top-1/2 left-3 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-accent/50 bg-bg/90 text-fg transition hover:border-accent hover:text-accent"
                    >
                      <ChevronLeft className="size-5" aria-hidden />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next project image"
                      className="absolute top-1/2 right-3 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-accent/50 bg-bg/90 text-fg transition hover:border-accent hover:text-accent"
                    >
                      <ChevronRight className="size-5" aria-hidden />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
