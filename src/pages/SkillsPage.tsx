import { Code2, Cpu, Database, Layers, Server, Wrench } from 'lucide-react'
import { SectionShell } from '../components/common/SectionShell'
import { AncientSkillWheels } from '../components/skills/AncientSkillWheels'
import { MorphPanel } from '../components/transitions/MorphPanel'
import { MorphWords } from '../components/transitions/MorphWords'
import { SharedImage } from '../components/transitions/SharedImage'
import { SKILLS_DATA } from '../data/portfolioData'
import { SECTION_IMAGES } from '../data/sectionImages'
import { useTheme } from '../hooks/useTheme'

const CATEGORY_ICONS = [Code2, Layers, Server, Database, Wrench, Cpu]

export function SkillsPage() {
  const image = SECTION_IMAGES.skills
  const { experienceTheme } = useTheme()
  const isAncient = experienceTheme === 'ancient'

  return (
    <SectionShell
      id="skills"
      allowScroll
      title={SKILLS_DATA.heading}
      media={image && <SharedImage image={image} hideOnMobileAndTablet />}
      mediaPosition="right"
    >
      <p className="mx-auto mt-4 max-w-prose text-base text-muted sm:text-lg lg:mx-0">
        <MorphWords text={SKILLS_DATA.intro} />
      </p>

      {isAncient ? (
        <AncientSkillWheels />
      ) : (
        <div className="mt-6 grid gap-3.5 text-left sm:grid-cols-2">
          {SKILLS_DATA.categories.map((group, index) => {
            const Icon = CATEGORY_ICONS[index % CATEGORY_ICONS.length]
            return (
              <MorphPanel
                key={group.category}
                index={index}
                className="border-sky-400/25 bg-[linear-gradient(to_right,rgba(34,211,238,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(34,211,238,0.03)_1px,transparent_1px)] bg-[size:18px_18px]"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-accent-soft text-accent">
                    <Icon aria-hidden className="size-4" />
                  </span>
                  <h2 className="font-display text-lg font-semibold text-fg">
                    {group.category}
                  </h2>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs font-medium text-fg/95 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </MorphPanel>
            )
          })}
        </div>
      )}
    </SectionShell>
  )
}
