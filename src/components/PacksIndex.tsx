import { useMemo, useState } from 'react'
import type { PackType, SoundPack } from '../data/packs'
import { packs } from '../data/packs'
import { contentLinks } from '../lib/contentLinks'
import { ArrowRightIcon, DownloadIcon } from './Icons'
import { ContentFooter, ContentHeader } from './ContentChrome'
import { Container } from './Container'
import { PackSampleButton } from './PackSampleButton'
import { SectionLabel } from './SectionLabel'
import { buttonClass } from './buttons'

type Filter = PackType | 'all'

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'clicky', label: 'Clicky' },
  { id: 'tactile', label: 'Tactile' },
  { id: 'linear', label: 'Linear' },
  { id: 'thock', label: 'Thock' },
  { id: 'creamy', label: 'Creamy' },
]

const noticesUrl =
  'https://github.com/sumanthrmalagar/MechKeys/blob/main/sounds/packs/THIRD_PARTY_NOTICES.md'

function PackCard({ pack, index }: { pack: SoundPack; index: number }) {
  const href = `./${pack.id}.html`

  return (
    <article className="group flex flex-col border border-line bg-card p-5 transition-colors duration-150 hover:border-line-strong">
      <div className="flex items-baseline justify-between gap-3">
        <span className="catalog-num">{String(index + 1).padStart(2, '0')}</span>
        <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
          {pack.typeLabel}
        </span>
      </div>

      <h3 className="mt-3 font-serif text-[clamp(24px,2.4vw,30px)] font-normal leading-[1.02] tracking-[-0.01em]">
        <a
          className="transition-colors duration-150 group-hover:text-rust"
          href={href}
        >
          {pack.name}
        </a>
      </h3>
      <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.08em] text-faint">
        {pack.brand} · {pack.switchName}
      </p>

      <p className="mt-3 flex-1 text-[12.5px] leading-[1.6] text-muted">
        {pack.description}
      </p>

      <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-3">
        <div className="min-w-0">
          <dt className="font-mono text-[9px] uppercase tracking-[0.08em] text-faint">
            Creator
          </dt>
          <dd className="mt-1 truncate text-[11.5px] leading-[1.4] text-ink">
            {pack.author}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="font-mono text-[9px] uppercase tracking-[0.08em] text-faint">
            Samples
          </dt>
          <dd className="mt-1 text-[11.5px] leading-[1.4] text-ink">
            {pack.samples}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="font-mono text-[9px] uppercase tracking-[0.08em] text-faint">
            License
          </dt>
          <dd className="mt-1 text-[11.5px] leading-[1.4] text-ink">
            {pack.license}
          </dd>
        </div>
      </dl>

      <div className="mt-4 flex items-center justify-between gap-3">
        <PackSampleButton pack={pack} />
        <a
          className="text-link"
          href={href}
          aria-label={`Open the ${pack.name} pack page`}
        >
          Open pack
          <ArrowRightIcon className="size-3.5" />
        </a>
      </div>
    </article>
  )
}

export function PacksIndex() {
  const [filter, setFilter] = useState<Filter>('all')
  const links = contentLinks('packs')

  const counts = useMemo(() => {
    const next: Record<Filter, number> = {
      all: packs.length,
      clicky: 0,
      tactile: 0,
      linear: 0,
      thock: 0,
      creamy: 0,
    }
    for (const pack of packs) next[pack.type] += 1
    return next
  }, [])

  const visible = useMemo(
    () => (filter === 'all' ? packs : packs.filter((pack) => pack.type === filter)),
    [filter],
  )

  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2.5 focus:text-[13px] focus:font-medium focus:text-paper"
        href="#library"
      >
        Skip to content
      </a>

      <ContentHeader section="packs" />

      <main id="library">
        <section className="border-b border-line py-[clamp(56px,7vw,90px)]">
          <Container>
            <nav
              aria-label="Breadcrumb"
              className="font-mono text-[9.5px] uppercase tracking-[0.09em] text-faint"
            >
              <a className="transition-colors hover:text-rust" href={links.home}>
                Home
              </a>
              <span aria-hidden="true"> / </span>
              <span className="text-muted">Packs</span>
            </nav>

            <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end lg:gap-20">
              <div>
                <SectionLabel flush>The library</SectionLabel>
                <h1 className="mt-4 max-w-[15ch] text-balance font-serif text-[clamp(2.875rem,7vw,5.25rem)] font-normal leading-[0.94] tracking-[-0.03em]">
                  Eleven switches.
                  <br />
                  <em className="italic text-rust">Every key recorded.</em>
                </h1>
                <p className="mt-5 max-w-[58ch] text-[14px] leading-[1.72] text-muted text-pretty">
                  Every pack ships inside MechKeys. Hear a short sample, open a
                  pack for the full 65% board, and read the creator, license,
                  and original source before you install.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a className={buttonClass('ink', 'md')} href={links.releases}>
                    <DownloadIcon className="size-4" />
                    Download MechKeys
                  </a>
                  <a className="text-link" href={links.guide}>
                    Read the installation guide
                    <ArrowRightIcon className="size-3.5" />
                  </a>
                </div>
              </div>

              <dl className="grid grid-cols-1 gap-x-5 gap-y-4 border-t border-line-strong pt-4 sm:grid-cols-2">
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Packs
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    {packs.length}, bundled with the app
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Demo files
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    682 normalized samples
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Licenses
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    10 MIT, 1 CC0
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Platforms
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    Windows 10 / 11
                    <br />
                    Linux x86_64
                  </dd>
                </div>
              </dl>
            </div>
          </Container>
        </section>

        <section
          aria-labelledby="packs-heading"
          className="py-[clamp(52px,7vw,86px)]"
        >
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line-strong pb-4">
              <div>
                <SectionLabel flush>Browse</SectionLabel>
                <h2
                  id="packs-heading"
                  className="mt-3 font-serif text-[clamp(2rem,3.6vw,2.75rem)] font-normal leading-[1.02] tracking-[-0.02em]"
                >
                  All packs
                </h2>
              </div>
              <p className="max-w-[42ch] text-[12.5px] leading-[1.6] text-muted">
                Samples are real pack audio. The full board is one click away
                on each pack page.
              </p>
            </div>

            <div
              className="no-scrollbar -mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
              role="group"
              aria-label="Filter packs by switch type"
            >
              {filters.map((item) => {
                const selected = filter === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setFilter(item.id)}
                    className={`inline-flex h-11 items-center gap-2 border px-4 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors duration-150 ${
                      selected
                        ? 'border-ink bg-ink text-paper'
                        : 'border-line-strong text-muted hover:border-ink hover:text-ink'
                    }`}
                  >
                    {item.label}
                    <span
                      className={selected ? 'text-paper/60' : 'text-faint'}
                      aria-hidden="true"
                    >
                      {counts[item.id]}
                    </span>
                  </button>
                )
              })}
            </div>

            <p className="sr-only" aria-live="polite">
              {visible.length} {visible.length === 1 ? 'pack' : 'packs'} shown
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((pack) => (
                <PackCard
                  key={pack.id}
                  pack={pack}
                  index={packs.findIndex((item) => item.id === pack.id)}
                />
              ))}
            </div>

            <p className="mt-6 border-t border-line pt-3 font-mono text-[9.5px] uppercase leading-[1.7] tracking-[0.06em] text-faint">
              Every pack is bundled with MechKeys. No separate pack download,
              no account, no upload.
            </p>
          </Container>
        </section>

        <section
          aria-labelledby="paperwork-heading"
          className="border-t border-line py-[clamp(52px,7vw,86px)]"
        >
          <Container>
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
              <div>
                <SectionLabel number="01">The paperwork</SectionLabel>
                <h2
                  id="paperwork-heading"
                  className="mt-3 text-balance font-serif text-[clamp(2.25rem,4.6vw,3.5rem)] font-normal leading-[0.98] tracking-[-0.02em]"
                >
                  The license travels
                  <br />
                  <em className="italic text-rust">with the pack.</em>
                </h2>
              </div>

              <div className="border-t border-line-strong pt-4">
                <p className="max-w-[54ch] text-[13.5px] leading-[1.72] text-muted text-pretty">
                  MechKeys did not record these packs. Each pack page names the
                  creator, the copyright holder, the license, and the original
                  source. Ten packs are MIT; AULA F75 Max is CC0-1.0. The
                  recording rights stay with their authors.
                </p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  <a
                    className="text-link"
                    href={noticesUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Read the audio notices ↗
                  </a>
                  <a
                    className="text-link"
                    href="https://github.com/sumanthrmalagar/MechKeys/blob/main/AUDIO_LICENSE_AUDIT.md"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Read the license audit ↗
                  </a>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <section
          aria-labelledby="library-cta-heading"
          className="border-t border-line py-[clamp(56px,7vw,90px)] text-center"
        >
          <Container>
            <h2
              id="library-cta-heading"
              className="mx-auto max-w-[14ch] text-balance font-serif text-[clamp(2.25rem,5vw,3.75rem)] font-normal leading-[0.98] tracking-[-0.02em]"
            >
              Pick a switch.
              <br />
              <em className="italic text-rust">Hear it on your machine.</em>
            </h2>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a className={buttonClass('ink', 'md')} href={links.releases}>
                <DownloadIcon className="size-4" />
                Download MechKeys
              </a>
              <a className={buttonClass('outline', 'md')} href={links.guide}>
                Installation guide
              </a>
            </div>
          </Container>
        </section>
      </main>

      <ContentFooter section="packs" />
    </>
  )
}
