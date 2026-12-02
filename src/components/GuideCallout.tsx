import { ArrowRightIcon } from './Icons'
import { Container } from './Container'
import { buttonClass } from './buttons'

export function GuideCallout() {
  return (
    <section
      id="installation-guide"
      aria-labelledby="installation-guide-heading"
      className="border-t border-line py-[clamp(56px,7vw,90px)]"
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
          <div>
            <h2
              id="installation-guide-heading"
              className="text-balance font-serif text-[clamp(2.25rem,4.6vw,3.5rem)] font-normal leading-[0.98] tracking-[-0.02em]"
            >
              Installation Guide
            </h2>
            <p className="mt-3 max-w-[58ch] text-[13.5px] leading-[1.68] text-muted text-pretty">
              The complete Windows and Linux path: choose the right build,
              verify the download, set up audio, and import your first sound
              pack.
            </p>
          </div>
          <a
            className={buttonClass('outline', 'md')}
            href="./installation-guide.html"
          >
            Read the guide
            <ArrowRightIcon className="size-4" />
          </a>
        </div>
      </Container>
    </section>
  )
}
