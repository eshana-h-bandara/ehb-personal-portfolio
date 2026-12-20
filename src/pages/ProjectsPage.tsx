import { useState } from 'react'
import { ancientAmbientAudio } from '../audio/ancientAmbientAudio'
import { SectionShell } from '../components/common/SectionShell'
import { AncientProjectMap } from '../components/projects/AncientProjectMap'
import { ProjectDossierCard } from '../components/projects/ProjectDossierCard'
import { MorphWords } from '../components/transitions/MorphWords'
import { PROJECTS_DATA } from '../data/portfolioData'

export function ProjectsPage() {
  const [selectedId, setSelectedId] = useState<string>(
    PROJECTS_DATA.entries[0]?.id ?? 'bizshare',
  )

  const handleSelectProject = (id: string) => {
    setSelectedId(id)
    ancientAmbientAudio.playMapSelectSound()
  }

  const selectedProject =
    PROJECTS_DATA.entries.find((p) => p.id === selectedId) ??
    PROJECTS_DATA.entries[0]

  const completedProjects = PROJECTS_DATA.entries.filter(
    (p) => p.status !== 'upcoming',
  )

  return (
    <SectionShell
      id="projects"
      title={PROJECTS_DATA.heading}
      allowScroll
    >
      <p className="mx-auto mt-4 max-w-2xl text-base text-muted sm:text-lg">
        <MorphWords text={PROJECTS_DATA.intro} />
      </p>

      {/* Mobile / Tablet: Normal scrollable project cards (map hidden) */}
      <div className="mx-auto mt-6 grid max-w-2xl gap-4 lg:hidden">
        {completedProjects.map((project) => (
          <ProjectDossierCard key={project.id} project={project} compact />
        ))}
      </div>

      {/* Desktop: Left Dossier + Right Interactive Ancient Map */}
      <div className="mx-auto mt-7 hidden max-w-6xl items-stretch gap-5 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
        <div>
          {selectedProject && <ProjectDossierCard project={selectedProject} />}
        </div>

        <div>
          <AncientProjectMap
            projects={PROJECTS_DATA.entries}
            selectedId={selectedId}
            onSelect={handleSelectProject}
          />
        </div>
      </div>
    </SectionShell>
  )
}
