import { Download, Mail, Phone } from 'lucide-react'
import { Button, LinkButton } from '../components/common/Button'
import { SectionShell } from '../components/common/SectionShell'
import { SocialButtons } from '../components/common/SocialButtons'
import { MorphPanel } from '../components/transitions/MorphPanel'
import { MorphText } from '../components/transitions/MorphText'
import { MorphWords } from '../components/transitions/MorphWords'
import { SharedImage } from '../components/transitions/SharedImage'
import { CONTENT, headingOf } from '../data/placeholderContent'
import { PROFILE } from '../data/profile'
import { SECTION_IMAGES } from '../data/sectionImages'
import { SECTIONS } from '../data/sections'
import { useSectionNavigation } from '../hooks/useSectionNavigation'
import type { SectionDefinition, SectionId } from '../types/portfolio'

export interface SectionPlaceholderProps {
  section: SectionDefinition
}

/** Text-only sections each get their own panel arrangement. */
const COLUMNS: Record<SectionId, string> = {
  home: '',
  about: 'sm:grid-cols-2',
  skills: 'sm:grid-cols-3',
  education: 'sm:grid-cols-2',
  projects: 'sm:grid-cols-3',
  experience: 'mx-auto max-w-2xl',
  contact: 'mx-auto max-w-3xl sm:grid-cols-2',
}

const pad = (value: number) => String(value).padStart(2, '0')

/** Temporary layout for each section until the real designs are built. */
export function SectionPlaceholder({ section }: SectionPlaceholderProps) {
  const { goTo } = useSectionNavigation()
  const position = SECTIONS.findIndex((item) => item.id === section.id) + 1
  const content = CONTENT[section.id]
  const Icon = section.icon
  const image = SECTION_IMAGES[section.id]
  const open = (id: SectionId) => goTo(SECTIONS.findIndex((item) => item.id === id))

  return (
    <SectionShell
      id={section.id}
      title={headingOf(section)}
      eyebrow={`${pad(position)} / ${pad(SECTIONS.length)} · ${section.title}`}
      media={image && <SharedImage image={image} />}
      mediaPosition={section.id === 'about' ? 'left' : 'right'}
    >
      <p
        className={`mt-4 max-w-prose text-base text-muted sm:text-lg mx-auto ${image ? 'lg:mx-0' : ''}`}
      >
        <MorphWords text={content.intro} />
      </p>

      {content.cards.length > 0 && (
        <div className={`mt-7 grid gap-4 text-left ${COLUMNS[section.id]}`}>
          {content.cards.map((card, index) => (
            <MorphPanel key={card.title} index={index}>
              <Icon aria-hidden className="mb-3 size-5 text-accent" />
              <h2 className="font-display text-2xl leading-tight font-semibold">
                <MorphWords text={card.title} delay={0.1 + index * 0.08} />
              </h2>
              <p className="mt-2 text-sm text-muted">
                <MorphWords text={card.text} delay={0.18 + index * 0.08} />
              </p>
            </MorphPanel>
          ))}
        </div>
      )}

      {section.id === 'home' && (
        <MorphText
          order={3}
          className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
        >
          <Button onClick={() => open('projects')}>View projects</Button>
          <LinkButton variant="secondary" href={PROFILE.cvUrl} download>
            <Download aria-hidden className="size-4" />
            Download CV
          </LinkButton>
          <SocialButtons />
        </MorphText>
      )}

      {section.id === 'contact' && (
        <MorphText order={5} className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <LinkButton href={PROFILE.email && `mailto:${PROFILE.email}`}>
            <Mail aria-hidden className="size-4" />
            Email me
          </LinkButton>
          <LinkButton variant="secondary" href={PROFILE.phone && `tel:${PROFILE.phone}`}>
            <Phone aria-hidden className="size-4" />
            Call
          </LinkButton>
          <SocialButtons />
        </MorphText>
      )}
    </SectionShell>
  )
}
