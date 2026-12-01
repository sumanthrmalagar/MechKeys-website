import { Container } from './Container'
import { SectionLabel } from './SectionLabel'

const specs = [
  ['Hook sees', 'A sound category'],
  ['Logs contain', 'Categories + timings'],
  ['Process match', 'Executable names only'],
  ['Network code', 'None'],
  ['License', 'MIT, including source'],
]

export function Privacy() {
  return (
    <section
      id="privacy"
      aria-labelledby="privacy-heading"
      className="border-t border-line bg-ink-deep py-[clamp(76px,9vw,124px)] text-on-ink"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)] lg:gap-20">
          <div>
            <h2
              id="privacy-heading"
              className="font-serif text-[clamp(2.875rem,7.6vw,6.75rem)] font-normal leading-[0.87] tracking-[-0.06em]"
            >
              <span className="block">No account.</span>
              <span className="block">No telemetry.</span>
              <em className="block italic text-on-ink-accent">No typed text.</em>
            </h2>
            <SectionLabel number="04" tone="ink">
              Privacy
            </SectionLabel>
          </div>

          <div className="border-t border-on-ink/20 pt-5">
            <p className="mb-4 max-w-[44ch] text-[13.5px] leading-[1.72] text-on-ink-muted text-pretty">
              The hook classifies a key into a sound category and discards the
              character.{' '}
              <strong className="font-medium text-on-ink">
                Logs never contain typed text or physical key names.
              </strong>{' '}
              Per-app auto-mute compares executable names only; window titles
              and document names are never read.
            </p>
            <p className="mb-5 max-w-[44ch] text-[13.5px] leading-[1.72] text-on-ink-muted text-pretty">
              MechKeys has no background network code. The update action opens
              GitHub in your browser. Pack imports are local ZIP conversions.
              Nothing is uploaded.
            </p>
            <a
              className="text-link text-link--light"
              href="https://github.com/sumanthrmalagar/MechKeys/blob/main/SECURITY.md"
              target="_blank"
              rel="noreferrer"
            >
              Read the security policy ↗
            </a>

            <ul className="mt-6 border-t border-on-ink/15">
              {specs.map(([label, value]) => (
                <li
                  className="grid grid-cols-[94px_minmax(0,1fr)] gap-3 border-b border-on-ink/10 py-3"
                  key={label}
                >
                  <span className="pt-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-on-ink-faint">
                    {label}
                  </span>
                  <span className="font-mono text-[10px] leading-[1.55] text-on-ink-strong">
                    {value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-1.5 border-t border-on-ink/15 pt-3 font-mono text-[9.5px] uppercase tracking-[0.06em] text-on-ink-faint sm:flex-row sm:items-center sm:justify-between sm:gap-5">
          <span>The character is discarded before it can be stored.</span>
          <span className="sm:text-right">
            Self-signed Windows builds, disclosed · checksums in every release
          </span>
        </div>
      </Container>
    </section>
  )
}
