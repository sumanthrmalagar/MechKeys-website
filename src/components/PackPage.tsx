import type { ReactNode } from 'react'
import type { SoundPack } from '../data/packs'
import { packs } from '../data/packs'
import { useSoundDemo } from '../audio/useSoundDemo'
import { contentLinks } from '../lib/contentLinks'
import { ArrowRightIcon, DownloadIcon, PlayIcon } from './Icons'
import { Board, BoardToolbar } from './Board'
import { ContentFooter, ContentHeader } from './ContentChrome'
import { Container } from './Container'
import { SectionLabel } from './SectionLabel'
import { buttonClass } from './buttons'

const auditUrl =
  'https://github.com/sumanthrmalagar/MechKeys/blob/main/AUDIO_LICENSE_AUDIT.md'

function MetaRow({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <div className="grid grid-cols-[92px_minmax(0,1fr)] gap-3 border-b border-line py-3">
      <dt className="pt-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
        {label}
      </dt>
      <dd className="break-words text-[12.5px] leading-[1.5] text-ink">
        {children}
      </dd>
    </div>
  )
}

function relatedPacks(pack: SoundPack): SoundPack[] {
  const sameType = packs.filter(
    (item) => item.id !== pack.id && item.type === pack.type,
  )
  const rest = packs.filter(
    (item) => item.id !== pack.id && item.type !== pack.type,
  )
  return [...sameType, ...rest].slice(0, 4)
}

export function PackPage({ pack }: { pack: SoundPack }) {
  const demo = useSoundDemo({ fixedPackId: pack.id })
  const links = contentLinks('packs')
  const index = packs.findIndex((item) => item.id === pack.id)
  const related = relatedPacks(pack)

  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2.5 focus:text-[13px] focus:font-medium focus:text-paper"
        href="#pack-content"
      >
        Skip to content
      </a>

      <ContentHeader section="packs" />

      <main id="pack-content">
        <section className="border-b border-line py-[clamp(46px,6vw,76px)]">
          <Container>
            <nav
              aria-label="Breadcrumb"
              className="font-mono text-[9.5px] uppercase tracking-[0.09em] text-faint"
            >
              <a className="transition-colors hover:text-rust" href="./">
                Packs
              </a>
              <span aria-hidden="true"> / </span>
              <span className="text-muted">{pack.name}</span>
            </nav>

            <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.9fr)] lg:items-start lg:gap-20">
              <div>
                <SectionLabel flush>
                  Pack {String(index + 1).padStart(2, '0')} · {pack.typeLabel}
                </SectionLabel>
                <h1 className="mt-4 max-w-[14ch] text-balance font-serif text-[clamp(2.875rem,7vw,5.25rem)] font-normal leading-[0.94] tracking-[-0.03em]">
                  {pack.name}
                </h1>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
                  {pack.brand} · {pack.switchName} · {pack.samples} samples
                </p>
                <p className="mt-5 max-w-[56ch] text-[14px] leading-[1.72] text-muted text-pretty">
                  {pack.description}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a className={buttonClass('ink', 'md')} href="#hear">
                    <PlayIcon className="size-3.5" />
                    Hear the board
                  </a>
                  <a
                    className={buttonClass('outline', 'md')}
                    href={links.releases}
                  >
                    <DownloadIcon className="size-4" />
                    Download MechKeys
                  </a>
                </div>

                <p className="mt-4 max-w-[48ch] font-mono text-[9.5px] uppercase leading-[1.7] tracking-[0.05em] text-faint">
                  Bundled with MechKeys · Real pack audio · No account needed
                </p>
              </div>

              <aside
                className="border border-line-strong bg-card p-5 print-shadow"
                aria-label={`${pack.name} pack facts`}
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-faint">
                    Pack dossier
                  </p>
                  {pack.verified ? (
                    <span className="-rotate-2 border border-rust/60 bg-rust/5 px-1.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-rust">
                      License verified
                    </span>
                  ) : null}
                </div>

                <dl className="mt-4 border-t border-line">
                  <MetaRow label="Creator">{pack.author}</MetaRow>
                  <MetaRow label="Samples">{pack.samples} samples</MetaRow>
                  <MetaRow label="Type">{pack.typeLabel}</MetaRow>
                  <MetaRow label="License">{pack.license}</MetaRow>
                  <MetaRow label="Copyright">{pack.copyright}</MetaRow>
                </dl>

                <div className="mt-4 flex flex-col items-start gap-1.5">
                  <a
                    className="inline-flex items-center gap-1.5 border-b border-line py-1 font-mono text-[10px] tracking-[0.06em] text-muted hover:border-rust hover:text-rust"
                    href={pack.source}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Original source ↗
                  </a>
                  <a
                    className="inline-flex items-center gap-1.5 border-b border-line py-1 font-mono text-[10px] tracking-[0.06em] text-muted hover:border-rust hover:text-rust"
                    href={pack.licenseUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    License document ↗
                  </a>
                </div>
              </aside>
            </div>
          </Container>
        </section>

        <section
          id="hear"
          aria-labelledby="hear-heading"
          className="scroll-mt-4 border-b border-line py-[clamp(46px,6vw,76px)]"
        >
          <Container>
            <h2 id="hear-heading" className="sr-only">
              Hear {pack.name}
            </h2>

            <BoardToolbar demo={demo} label="Hear it" />

            <div className="mx-auto mt-6 w-full max-w-[980px] min-w-0">
              <Board demo={demo} />
            </div>

            <div className="mt-6 flex flex-col gap-1 border-t border-line pt-3 font-mono text-[9.5px] uppercase tracking-[0.06em] text-faint sm:flex-row sm:items-center sm:justify-between sm:gap-5">
              <span>
                {pack.name} is locked to this board. Type anywhere to play it.
              </span>
              <span>Real pack audio · {pack.samples} source samples</span>
            </div>
          </Container>
        </section>

        <section
          aria-labelledby="paperwork-heading"
          className="border-b border-line py-[clamp(52px,7vw,86px)]"
        >
          <Container>
            <div className="grid gap-9 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
              <div>
                <SectionLabel number="01">The paperwork</SectionLabel>
                <h2
                  id="paperwork-heading"
                  className="mt-3 text-balance font-serif text-[clamp(2.25rem,4.6vw,3.5rem)] font-normal leading-[0.98] tracking-[-0.02em]"
                >
                  Every sound
                  <br />
                  <em className="italic text-rust">has a paper trail.</em>
                </h2>
                <p className="mt-5 max-w-[42ch] text-[13.5px] leading-[1.7] text-muted text-pretty">
                  MechKeys did not record these packs. The creator and upstream
                  publisher assert the recording rights; every file was checked
                  against the source before it shipped.
                </p>
              </div>

              <div>
                <dl className="border-t border-line-strong">
                  <MetaRow label="Creator">{pack.author}</MetaRow>
                  <MetaRow label="Copyright">{pack.copyright}</MetaRow>
                  <MetaRow label="License">
                    {pack.license} —{' '}
                    <a
                      className="border-b border-line-strong text-ink transition-colors hover:border-rust hover:text-rust"
                      href={pack.licenseUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      read the license ↗
                    </a>
                  </MetaRow>
                  <MetaRow label="Source">
                    <a
                      className="border-b border-line-strong text-ink transition-colors hover:border-rust hover:text-rust"
                      href={pack.source}
                      target="_blank"
                      rel="noreferrer"
                    >
                      original recording source ↗
                    </a>
                  </MetaRow>
                  <MetaRow label="Samples">
                    {pack.samples} source samples; 62 keys normalized for the
                    browser demo
                  </MetaRow>
                  <MetaRow label="Status">
                    {pack.verified
                      ? 'License checked against the upstream source'
                      : 'Not yet verified'}
                  </MetaRow>
                </dl>

                <p className="mt-5 font-mono text-[9.5px] leading-[1.7] tracking-[0.04em] text-faint">
                  Evidence lives in <a className="text-muted underline decoration-line underline-offset-2 hover:text-rust" href={auditUrl} target="_blank" rel="noreferrer">AUDIO_LICENSE_AUDIT.md</a>{' '}
                  and the pack notices. Audio is redistributed under the
                  upstream MIT or CC0 terms.
                </p>
              </div>
            </div>
          </Container>
        </section>

        <section
          aria-labelledby="install-heading"
          className="border-b border-line py-[clamp(52px,7vw,86px)]"
        >
          <Container>
            <div className="grid gap-9 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
              <div>
                <SectionLabel number="02">Use it</SectionLabel>
                <h2
                  id="install-heading"
                  className="mt-3 text-balance font-serif text-[clamp(2.25rem,4.6vw,3.5rem)] font-normal leading-[0.98] tracking-[-0.02em]"
                >
                  Already inside
                  <br />
                  <em className="italic text-rust">the app.</em>
                </h2>
                <p className="mt-5 max-w-[42ch] text-[13.5px] leading-[1.7] text-muted text-pretty">
                  You do not download this pack separately. Download MechKeys,
                  open the settings window, and choose it from the library.
                </p>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                  <a className="text-link" href={links.guide}>
                    Installation guide
                    <ArrowRightIcon className="size-3.5" />
                  </a>
                  <a className="text-link" href={links.releases}>
                    Releases
                    <ArrowRightIcon className="size-3.5" />
                  </a>
                </div>
              </div>

              <ol className="border-t border-line-strong">
                {[
                  {
                    title: 'Download the app',
                    body: 'Choose Setup.exe or the portable zip on Windows; the .deb or tar.gz on Linux.',
                  },
                  {
                    title: 'Open the sound library',
                    body: 'The tray icon opens Settings. The Sound pack tab and Pack Manager both list every bundled pack.',
                  },
                  {
                    title: `Select ${pack.name}`,
                    body: 'The board changes immediately. Per-key routing, category gain, and profiles apply to this pack like any other.',
                  },
                ].map((step, stepIndex) => (
                  <li
                    className="grid grid-cols-[38px_minmax(0,1fr)] gap-[18px] border-b border-line py-[20px]"
                    key={step.title}
                  >
                    <span className="font-serif text-[24px] italic leading-[1.1] text-rust">
                      {String(stepIndex + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="mb-1.5 font-serif text-[22px] font-normal leading-[1.1]">
                        {step.title}
                      </h3>
                      <p className="text-[12.5px] leading-[1.65] text-muted">
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Container>
        </section>

        <section
          aria-labelledby="more-heading"
          className="py-[clamp(52px,7vw,86px)]"
        >
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line-strong pb-4">
              <div>
                <SectionLabel flush>Keep listening</SectionLabel>
                <h2
                  id="more-heading"
                  className="mt-3 font-serif text-[clamp(2rem,3.6vw,2.75rem)] font-normal leading-[1.02] tracking-[-0.02em]"
                >
                  More packs
                </h2>
              </div>
              <a className="text-link" href="./">
                All eleven packs
                <ArrowRightIcon className="size-3.5" />
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <a
                  className="group border border-line bg-card p-4 transition-colors duration-150 hover:border-line-strong"
                  key={item.id}
                  href={`./${item.id}.html`}
                >
                  <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-faint">
                    {item.typeLabel} · {item.license}
                  </span>
                  <span className="mt-2 block font-serif text-[21px] leading-[1.05] transition-colors group-hover:text-rust">
                    {item.name}
                  </span>
                  <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.08em] text-faint">
                    {item.brand} · {item.samples} samples
                  </span>
                </a>
              ))}
            </div>

            <p className="mt-6 border-t border-line pt-3 font-mono text-[9.5px] uppercase leading-[1.7] tracking-[0.06em] text-faint">
              Every pack is bundled with MechKeys. No separate pack download,
              no account, no upload.
            </p>
          </Container>
        </section>
      </main>

      <ContentFooter section="packs" />
    </>
  )
}
