import { Briefcase, Mail, Phone, UserCheck } from 'lucide-react'
import { SectionShell } from '../components/common/SectionShell'
import { MorphPanel } from '../components/transitions/MorphPanel'
import { MorphText } from '../components/transitions/MorphText'
import { MorphWords } from '../components/transitions/MorphWords'
import { EXPERIENCE_DATA } from '../data/portfolioData'

export function ExperiencePage() {
  const { entries, reference } = EXPERIENCE_DATA

  return (
    <SectionShell
      id="experience"
      title={EXPERIENCE_DATA.heading}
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

        {/* Verified CV Reference */}
        <MorphText order={4} className="pt-1">
          <div className="glass rounded-2xl p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <UserCheck aria-hidden className="size-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold tracking-widest text-accent uppercase">
                    Reference
                  </p>
                  <h3 className="font-display text-lg font-bold text-fg">
                    {reference.name}
                  </h3>
                  <p className="text-xs text-muted">
                    {reference.role} · {reference.organization}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 text-xs text-muted">
                <a
                  href={`mailto:${reference.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-accent"
                >
                  <Mail aria-hidden className="size-3.5 text-accent" />
                  {reference.email}
                </a>
                <a
                  href={`tel:${reference.phone}`}
                  className="inline-flex items-center gap-1.5 hover:text-accent"
                >
                  <Phone aria-hidden className="size-3.5 text-accent" />
                  {reference.phone}
                </a>
              </div>
            </div>
          </div>
        </MorphText>
      </div>
    </SectionShell>
  )
}
