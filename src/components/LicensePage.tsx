import licenseText from '../../LICENSE?raw'
import { repoUrl } from '../data/links'
import { contentLinks } from '../lib/contentLinks'
import { ArrowRightIcon } from './Icons'
import { ContentFooter, ContentHeader } from './ContentChrome'
import { Container } from './Container'
import { SectionLabel } from './SectionLabel'

const scopes = [
  {
    title: 'Website source',
    license: 'MIT',
    body: 'The React site in this repository, including its components, styles, and build scripts.',
  },
  {
    title: 'MechKeys app',
    license: 'MIT',
    body: 'The tray app, input workers, mixer, settings window, and release scripts.',
  },
  {
    title: 'Sound packs',
    license: '10 MIT · 1 CC0',
    body: 'The recordings are separate works. Each pack names its creator, source, and license document.',
  },
  {
    title: 'Bundled fonts',
    license: 'SIL OFL 1.1',
    body: 'Instrument Serif, Inter, and IBM Plex Mono keep their own font licenses.',
  },
]

export function LicensePage() {
  const links = contentLinks('license')

  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2.5 focus:text-[13px] focus:font-medium focus:text-paper"
        href="#license-content"
      >
        Skip to content
      </a>

      <ContentHeader section="license" />

      <main id="license-content">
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
              <span className="text-muted">License</span>
            </nav>

            <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end lg:gap-20">
              <div>
                <SectionLabel flush>Legal</SectionLabel>
                <h1 className="mt-4 max-w-[12ch] text-balance font-serif text-[clamp(2.875rem,7vw,5.25rem)] font-normal leading-[0.94] tracking-[-0.03em]">
                  MIT License.
                </h1>
                <p className="mt-5 max-w-[58ch] text-[14px] leading-[1.72] text-muted text-pretty">
                  MechKeys is open source under the MIT License. The app, the
                  website, and the sound packs are separate works with separate
                  terms; this page lays out which is which.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a className="text-link" href="#mit-text">
                    Read the MIT text
                    <ArrowRightIcon className="size-3.5" />
                  </a>
                  <a
                    className="text-link"
                    href={links.licenseFile}
                    download
                  >
                    Download LICENSE.txt
                  </a>
                </div>
              </div>

              <dl className="grid grid-cols-1 gap-x-5 gap-y-4 border-t border-line-strong pt-4 sm:grid-cols-2">
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Code
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    MIT
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Copyright
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    2026 MechKeys contributors
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Audio
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    10 MIT, 1 CC0
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Fonts
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    SIL OFL 1.1
                  </dd>
                </div>
              </dl>
            </div>
          </Container>
        </section>

        <section
          aria-labelledby="scope-heading"
          className="border-b border-line py-[clamp(52px,7vw,86px)]"
        >
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line-strong pb-4">
              <div>
                <SectionLabel flush>Scope</SectionLabel>
                <h2
                  id="scope-heading"
                  className="mt-3 font-serif text-[clamp(2rem,3.6vw,2.75rem)] font-normal leading-[1.02] tracking-[-0.02em]"
                >
                  What the license covers
                </h2>
              </div>
              <p className="max-w-[42ch] text-[12.5px] leading-[1.6] text-muted">
                One repository, four kinds of work. The license on each is
                independent.
              </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {scopes.map((scope) => (
                <article
                  className="border border-line bg-card p-5"
                  key={scope.title}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-[22px] font-normal leading-[1.1]">
                      {scope.title}
                    </h3>
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-rust">
                      {scope.license}
                    </span>
                  </div>
                  <p className="mt-2 text-[12.5px] leading-[1.6] text-muted">
                    {scope.body}
                  </p>
                </article>
              ))}
            </div>

            <p className="mt-5 max-w-[72ch] text-[13px] leading-[1.7] text-muted">
              The MIT License does not cover the sound recordings, the bundled
              fonts, or the third-party software included in the app. Those
              keep their own notices and license texts.
            </p>
          </Container>
        </section>

        <section
          id="mit-text"
          aria-labelledby="mit-heading"
          className="scroll-mt-6 border-b border-line py-[clamp(52px,7vw,86px)]"
        >
          <Container>
            <div className="grid gap-9 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
              <div>
                <SectionLabel number="01">The text</SectionLabel>
                <h2
                  id="mit-heading"
                  className="mt-3 text-balance font-serif text-[clamp(2.25rem,4.6vw,3.5rem)] font-normal leading-[0.98] tracking-[-0.02em]"
                >
                  The MIT License,
                  <br />
                  <em className="italic text-rust">verbatim.</em>
                </h2>
                <p className="mt-5 max-w-[42ch] text-[13.5px] leading-[1.7] text-muted text-pretty">
                  The same text is shipped in the app, the portable archive, the
                  installer, and this repository.
                </p>
                <p className="mt-4 font-mono text-[9.5px] uppercase leading-[1.7] tracking-[0.05em] text-faint">
                  SPDX: MIT · Copyright (c) 2026 MechKeys contributors
                </p>
              </div>

              <div>
                <pre
                  className="overflow-x-auto border border-line bg-card p-5 font-mono text-[11.5px] leading-[1.75] text-ink sm:p-6"
                  tabIndex={0}
                >
                  <code>{licenseText.trim()}</code>
                </pre>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                  <a
                    className="text-link"
                    href={links.licenseFile}
                    download
                  >
                    Download LICENSE.txt
                  </a>
                  <a
                    className="text-link"
                    href={`${repoUrl}/blob/main/LICENSE`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View on GitHub ↗
                  </a>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <section
          aria-labelledby="related-heading"
          className="py-[clamp(52px,7vw,86px)]"
        >
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line-strong pb-4">
              <div>
                <SectionLabel flush>Related</SectionLabel>
                <h2
                  id="related-heading"
                  className="mt-3 font-serif text-[clamp(2rem,3.6vw,2.75rem)] font-normal leading-[1.02] tracking-[-0.02em]"
                >
                  The other paperwork
                </h2>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <a
                className="group border border-line bg-card p-5 transition-colors duration-150 hover:border-line-strong"
                href={links.audio}
              >
                <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-faint">
                  Audio
                </span>
                <span className="mt-2 block font-serif text-[24px] leading-[1.05] transition-colors group-hover:text-rust">
                  Sound pack licenses
                </span>
                <span className="mt-2 block text-[12.5px] leading-[1.6] text-muted">
                  Creator, copyright, source, and the MIT/CC0 texts for all
                  eleven packs.
                </span>
              </a>

              <a
                className="group border border-line bg-card p-5 transition-colors duration-150 hover:border-line-strong"
                href={`${repoUrl}/blob/main/THIRD_PARTY_NOTICES.md`}
                target="_blank"
                rel="noreferrer"
              >
                <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-faint">
                  Software
                </span>
                <span className="mt-2 block font-serif text-[24px] leading-[1.05] transition-colors group-hover:text-rust">
                  Third-party notices
                </span>
                <span className="mt-2 block text-[12.5px] leading-[1.6] text-muted">
                  Python, audio, tray, and packaging components bundled in the
                  app.
                </span>
              </a>

              <a
                className="group border border-line bg-card p-5 transition-colors duration-150 hover:border-line-strong"
                href={links.releases}
              >
                <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-faint">
                  Builds
                </span>
                <span className="mt-2 block font-serif text-[24px] leading-[1.05] transition-colors group-hover:text-rust">
                  Releases
                </span>
                <span className="mt-2 block text-[12.5px] leading-[1.6] text-muted">
                  Artifacts, checksums, signing status, and the current version.
                </span>
              </a>
            </div>
          </Container>
        </section>
      </main>

      <ContentFooter section="license" />
    </>
  )
}
