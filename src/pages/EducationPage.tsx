import { Calendar, GraduationCap } from 'lucide-react'
import { SectionShell } from '../components/common/SectionShell'
import { MorphPanel } from '../components/transitions/MorphPanel'
import { MorphWords } from '../components/transitions/MorphWords'
import { EDUCATION_DATA } from '../data/portfolioData'

export function EducationPage() {
  return (
    <SectionShell
      id="education"
      title={EDUCATION_DATA.heading}
      allowScroll
    >
      <p className="mx-auto mt-4 max-w-2xl text-base text-muted sm:text-lg">
        <MorphWords text={EDUCATION_DATA.intro} />
      </p>

      <div className="mx-auto mt-7 grid max-w-4xl gap-4 text-left md:grid-cols-3">
        {EDUCATION_DATA.entries.map((entry, index) => (
          <MorphPanel key={entry.qualification} index={index} className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-2">
              <span className="flex size-9 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <GraduationCap aria-hidden className="size-4.5" />
              </span>
              <span className="rounded-full border border-(--glass-border) bg-accent-soft px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                {entry.status}
              </span>
            </div>

            <h2 className="font-display mt-4 text-xl leading-snug font-semibold text-fg">
              {entry.qualification}
            </h2>

            <p className="mt-1.5 text-sm font-medium text-accent">{entry.institution}</p>

            <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
              <Calendar aria-hidden className="size-3.5" />
              <span>{entry.period}</span>
            </p>

            <ul className="mt-3 space-y-1.5 border-t border-(--line) pt-3 text-xs leading-relaxed text-muted">
              {entry.highlights.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </MorphPanel>
        ))}
      </div>
    </SectionShell>
  )
}
