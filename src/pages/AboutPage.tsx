import { Globe } from 'lucide-react'
import { SectionShell } from '../components/common/SectionShell'
import { MorphText } from '../components/transitions/MorphText'
import { MorphWords } from '../components/transitions/MorphWords'
import { SharedImage } from '../components/transitions/SharedImage'
import { ABOUT_DATA } from '../data/portfolioData'
import { SECTION_IMAGES } from '../data/sectionImages'

export function AboutPage() {
  const image = SECTION_IMAGES.about

  return (
    <SectionShell
      id="about"
      title={ABOUT_DATA.heading}
      media={image && <SharedImage image={image} />}
      mediaPosition="left"
      allowScroll
    >
      <p className="mx-auto mt-5 max-w-prose text-base leading-relaxed text-fg/95 sm:text-lg lg:mx-0">
        <MorphWords text={ABOUT_DATA.intro} />
      </p>

      <MorphText
        order={2}
        className="mt-6 flex flex-wrap items-center justify-center gap-3 border-t border-(--line) pt-5 lg:justify-start"
      >
        <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-accent uppercase">
          <Globe aria-hidden className="size-4" />
          Languages
        </span>
        {ABOUT_DATA.languages.map((lang) => (
          <span
            key={lang.name}
            className="glass rounded-full px-3.5 py-1 text-xs text-fg/90"
          >
            {lang.name} · <span className="text-muted">{lang.level}</span>
          </span>
        ))}
      </MorphText>
    </SectionShell>
  )
}
