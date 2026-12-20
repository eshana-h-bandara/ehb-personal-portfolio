import { Briefcase } from 'lucide-react'
import { SectionShell } from '../components/common/SectionShell'
import { MorphPanel } from '../components/transitions/MorphPanel'
import { MorphWords } from '../components/transitions/MorphWords'
import { EXPERIENCE_DATA } from '../data/portfolioData'

export function ExperiencePage() {
  const { entries } = EXPERIENCE_DATA

  return (
    <SectionShell
      id="experience"
      title={EXPERIENCE_DATA.heading}
      allowScroll
    >
      <p className="mx-auto mt-3 max-w-2xl text-sm text-muted sm:text-base">
        <MorphWords text={EXPERIENCE_DATA.intro} />
      </p>

      <div className="mx-auto mt-5 max-w-4xl space-y-3 text-left">
        {entries.map((entry, index) => (
          <MorphPanel key={entry.title} index={index}>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Briefcase aria-hidden className="size-4.5" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-bold text-fg">
                    {entry.title}
                  </h2>
                  <p className="text-xs font-medium text-accent">{entry.context}</p>
                </div>
              </div>
              <span className="rounded-full border border-(--glass-border) bg-accent-soft px-3 py-0.5 text-[11px] font-semibold text-accent">
                {entry.period}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-muted">{entry.summary}</p>

            <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-fg/90">
              {entry.highlights.map((item, idx) => (
                <li key={idx} className="flex gap-2">
                  <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {entry.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-(--glass-border) px-2.5 py-0.5 text-[11px] text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </MorphPanel>
        ))}
      </div>
    </SectionShell>
  )
}
