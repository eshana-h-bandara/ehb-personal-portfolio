import { CodeXml, ExternalLink, FolderKanban, Star } from 'lucide-react'
import { LinkButton } from '../components/common/Button'
import { SectionShell } from '../components/common/SectionShell'
import { MorphPanel } from '../components/transitions/MorphPanel'
import { MorphWords } from '../components/transitions/MorphWords'
import { PROJECTS_DATA } from '../data/portfolioData'

export function ProjectsPage() {
  return (
    <SectionShell
      id="projects"
      title={PROJECTS_DATA.heading}
      allowScroll
    >
      <p className="mx-auto mt-4 max-w-2xl text-base text-muted sm:text-lg">
        <MorphWords text={PROJECTS_DATA.intro} />
      </p>

      <div className="mx-auto mt-7 grid max-w-5xl gap-4 text-left lg:grid-cols-3">
        {PROJECTS_DATA.entries.map((project, index) => (
          <MorphPanel
            key={project.id}
            index={index}
            className={`flex h-full flex-col ${
              project.featured ? 'ring-1 ring-accent/55' : ''
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="flex size-9 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <FolderKanban aria-hidden className="size-4.5" />
              </span>

              <div className="flex flex-wrap items-center gap-1.5">
                {project.featured && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-semibold text-on-accent">
                    <Star aria-hidden className="size-3" />
                    Featured
                  </span>
                )}
                {project.context && (
                  <span className="rounded-full border border-(--glass-border) px-2.5 py-0.5 text-[11px] font-medium text-muted">
                    {project.context}
                  </span>
                )}
              </div>
            </div>

            <h2 className="font-display mt-4 text-2xl font-bold text-fg">
              {project.name}
            </h2>
            <p className="text-xs font-semibold tracking-wider text-accent uppercase">
              {project.subtitle}
            </p>

            <p className="mt-2.5 text-sm leading-relaxed text-muted">
              {project.description}
            </p>

            <ul className="mt-3.5 space-y-1.5 border-t border-(--line) pt-3 text-xs leading-relaxed text-fg/90">
              {project.features.map((feature, idx) => (
                <li key={idx} className="flex gap-2">
                  <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-4">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-(--glass-border) bg-accent-soft px-2.5 py-0.5 text-[11px] font-medium text-fg/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <LinkButton
                  variant="secondary"
                  href={project.githubUrl}
                  target={project.githubUrl ? '_blank' : undefined}
                  rel={project.githubUrl ? 'noopener noreferrer' : undefined}
                  className="min-h-9 px-3.5 text-xs"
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
            </div>
          </MorphPanel>
        ))}
      </div>
    </SectionShell>
  )
}
