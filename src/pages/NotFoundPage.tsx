import { ArrowLeft } from 'lucide-react'
import { Button } from '../components/common/Button'
import { SectionShell } from '../components/common/SectionShell'
import { useSectionNavigation } from '../hooks/useSectionNavigation'

export function NotFoundPage() {
  const { goTo } = useSectionNavigation()

  return (
    <SectionShell id="home" title="Page Not Found" eyebrow="404">
      <p className="mx-auto mt-4 max-w-md text-base text-muted">
        The requested portfolio section could not be found. Return to the Home section to continue
        exploring.
      </p>
      <div className="mt-6 flex justify-center">
        <Button onClick={() => goTo(0)}>
          <ArrowLeft aria-hidden className="size-4" />
          Back to Home
        </Button>
      </div>
    </SectionShell>
  )
}
