import { packs } from '../data/packs'
import { repoUrl } from '../data/links'
import { contentLinks } from '../lib/contentLinks'
import { ArrowRightIcon } from './Icons'
import { ContentFooter, ContentHeader } from './ContentChrome'
import { Container } from './Container'
import { SectionLabel } from './SectionLabel'

const auditUrl = `${repoUrl}/blob/main/AUDIO_LICENSE_AUDIT.md`
const noticesUrl = `${repoUrl}/blob/main/sounds/packs/THIRD_PARTY_NOTICES.md`
const releasePacksUrl = `${repoUrl}/blob/main/sounds/RELEASE_PACKS.txt`

const totalSamples = packs.reduce((sum, pack) => sum + pack.samples, 0)
const mitPacks = packs.filter((pack) => pack.license === 'MIT').length
const cc0Packs = packs.length - mitPacks

const audioMitText = `MIT License

Copyright (c) 2026 Shreyas (Cherry MX Blue, Cherry MX Brown, Topre Purple Hybrid packs)
Copyright (c) Thomas Lai (Gateron, Kailh, NovelKeys, IBM and Alps packs from tplai/kbsim)
Copyright (c) 2026 Chris Brodie (GravaStar V75; recording by Ploszy)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`

export function AudioLicensesPage() {
  const links = contentLinks('audio')

  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2.5 focus:text-[13px] focus:font-medium focus:text-paper"
        href="#audio-licenses-content"
      >
        Skip to content
      </a>

      <ContentHeader section="audio" />

      <main id="audio-licenses-content">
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
              <a
                className="transition-colors hover:text-rust"
                href={links.packs}
              >
                Packs
              </a>
              <span aria-hidden="true"> / </span>
              <span className="text-muted">Audio licenses</span>
            </nav>

            <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end lg:gap-20">
              <div>
                <SectionLabel flush>Legal · Audio</SectionLabel>
                <h1 className="mt-4 max-w-[13ch] text-balance font-serif text-[clamp(2.875rem,7vw,5.25rem)] font-normal leading-[0.94] tracking-[-0.03em]">
                  Eleven packs.
                  <br />
                  <em className="italic text-rust">One paper trail.</em>
                </h1>
                <p className="mt-5 max-w-[58ch] text-[14px] leading-[1.72] text-muted text-pretty">
                  The recordings are separate works from the app. MechKeys did
                  not record them. Every included pack names its creator,
                  copyright, license, and original source.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a className="text-link" href={links.license}>
                    MechKeys MIT license
                    <ArrowRightIcon className="size-3.5" />
                  </a>
                  <a
                    className="text-link"
                    href={auditUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Full audit ↗
                  </a>
                </div>
              </div>

              <dl className="grid grid-cols-1 gap-x-5 gap-y-4 border-t border-line-strong pt-4 sm:grid-cols-2">
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Packs
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    {packs.length} included
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Licenses
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    {mitPacks} MIT, {cc0Packs} CC0
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Source samples
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    {totalSamples}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Demo files
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    682 normalized
                  </dd>
                </div>
              </dl>
            </div>

            <p className="mt-10 border-t border-line pt-3 font-mono text-[9.5px] uppercase leading-[1.7] tracking-[0.06em] text-faint">
              Only the eleven packs below ship in a release. Local imports
              without a verified redistribution license are not included.
            </p>
          </Container>
        </section>

        <section
          aria-labelledby="pack-table-heading"
          className="border-b border-line py-[clamp(52px,7vw,86px)]"
        >
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line-strong pb-4">
              <div>
                <SectionLabel flush>Included packs</SectionLabel>
                <h2
                  id="pack-table-heading"
                  className="mt-3 font-serif text-[clamp(2rem,3.6vw,2.75rem)] font-normal leading-[1.02] tracking-[-0.02em]"
                >
                  The eleven
                </h2>
              </div>
              <p className="max-w-[42ch] text-[12.5px] leading-[1.6] text-muted">
                Open a pack page for the per-key board, copyright, and license
                document.
              </p>
            </div>

            <div className="mt-6 overflow-x-auto border border-line">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-line-strong bg-paper-deep font-mono text-[9.5px] uppercase tracking-[0.08em] text-faint">
                    <th className="px-4 py-3 font-normal">Pack</th>
                    <th className="px-4 py-3 font-normal">Creator</th>
                    <th className="px-4 py-3 font-normal">License</th>
                    <th className="px-4 py-3 text-right font-normal">Samples</th>
                    <th className="px-4 py-3 font-normal">Source</th>
                  </tr>
                </thead>
                <tbody>
                  {packs.map((pack) => (
                    <tr
                      className="border-b border-line text-[12.5px] text-muted last:border-b-0"
                      key={pack.id}
                    >
                      <td className="px-4 py-3">
                        <a
                          className="font-serif text-[18px] leading-[1.1] text-ink transition-colors hover:text-rust"
                          href={`../packs/${pack.id}.html`}
                        >
                          {pack.name}
                        </a>
                        <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.08em] text-faint">
                          {pack.brand} · {pack.switchName}
                        </span>
                      </td>
                      <td className="max-w-[190px] px-4 py-3">{pack.author}</td>
                      <td className="px-4 py-3">
                        <a
                          className="border-b border-line-strong text-ink transition-colors hover:border-rust hover:text-rust"
                          href={pack.licenseUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {pack.license} ↗
                        </a>
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-[11px]">
                        {pack.samples}
                      </td>
                      <td className="px-4 py-3">
                        <a
                          className="text-link whitespace-nowrap"
                          href={pack.source}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Original ↗
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 font-mono text-[9.5px] uppercase leading-[1.7] tracking-[0.05em] text-faint">
              Source samples are the upstream files. The browser demo normalizes
              each pack to 62 keys, for 682 demo files in total.
            </p>
          </Container>
        </section>

        <section
          aria-labelledby="attribution-heading"
          className="border-b border-line py-[clamp(52px,7vw,86px)]"
        >
          <Container>
            <div className="grid gap-9 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
              <div>
                <SectionLabel number="01">Attribution</SectionLabel>
                <h2
                  id="attribution-heading"
                  className="mt-3 text-balance font-serif text-[clamp(2.25rem,4.6vw,3.5rem)] font-normal leading-[0.98] tracking-[-0.02em]"
                >
                  Who made
                  <br />
                  <em className="italic text-rust">each sound.</em>
                </h2>
                <p className="mt-5 max-w-[42ch] text-[13.5px] leading-[1.7] text-muted text-pretty">
                  MIT requires the copyright and permission notice to travel
                  with copies or substantial portions. CC0 does not require
                  attribution; MechKeys credits the author anyway.
                </p>
              </div>

              <dl className="border-t border-line-strong">
                <div className="border-b border-line py-4">
                  <dt className="font-serif text-[21px] leading-[1.1]">
                    Shreyas
                  </dt>
                  <dd className="mt-1.5 text-[12.5px] leading-[1.65] text-muted">
                    Copyright (c) 2026 Shreyas. Cherry MX Blue, Cherry MX Brown,
                    and Topre Purple Hybrid.
                  </dd>
                </div>
                <div className="border-b border-line py-4">
                  <dt className="font-serif text-[21px] leading-[1.1]">
                    Thomas Lai (tplai)
                  </dt>
                  <dd className="mt-1.5 text-[12.5px] leading-[1.65] text-muted">
                    Copyright (c) Thomas Lai. Gateron, Kailh, NovelKeys, IBM,
                    and Alps packs from tplai/kbsim.
                  </dd>
                </div>
                <div className="border-b border-line py-4">
                  <dt className="font-serif text-[21px] leading-[1.1]">
                    Chris Brodie · Ploszy
                  </dt>
                  <dd className="mt-1.5 text-[12.5px] leading-[1.65] text-muted">
                    Copyright (c) 2026 Chris Brodie. GravaStar V75, recorded by
                    Ploszy.
                  </dd>
                </div>
                <div className="border-b border-line py-4">
                  <dt className="font-serif text-[21px] leading-[1.1]">
                    SL4RZX (samuel quiceno)
                  </dt>
                  <dd className="mt-1.5 text-[12.5px] leading-[1.65] text-muted">
                    AULA F75 Max under CC0 1.0. Credited voluntarily.
                  </dd>
                </div>
              </dl>
            </div>
          </Container>
        </section>

        <section
          aria-labelledby="texts-heading"
          className="border-b border-line py-[clamp(52px,7vw,86px)]"
        >
          <Container>
            <div className="grid gap-9 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
              <div>
                <SectionLabel number="02">License texts</SectionLabel>
                <h2
                  id="texts-heading"
                  className="mt-3 text-balance font-serif text-[clamp(2.25rem,4.6vw,3.5rem)] font-normal leading-[0.98] tracking-[-0.02em]"
                >
                  MIT and CC0,
                  <br />
                  <em className="italic text-rust">verbatim.</em>
                </h2>
                <p className="mt-5 max-w-[42ch] text-[13.5px] leading-[1.7] text-muted text-pretty">
                  The same notices are shipped with every release. The full
                  audit and the pack notices are in the public repository.
                </p>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                  <a
                    className="text-link"
                    href={noticesUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Pack notices ↗
                  </a>
                  <a
                    className="text-link"
                    href={releasePacksUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Release pack list ↗
                  </a>
                </div>
              </div>

              <div>
                <pre
                  className="overflow-x-auto border border-line bg-card p-5 font-mono text-[11px] leading-[1.7] text-ink sm:p-6"
                  tabIndex={0}
                >
                  <code>{audioMitText}</code>
                </pre>
                <div className="mt-5 border-t border-line-strong pt-4">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-rust">
                    CC0 1.0
                  </p>
                  <p className="mt-2 text-[13px] leading-[1.7] text-muted">
                    The AULA F75 Max pack is dedicated to the public domain under
                    CC0 1.0. Read the{' '}
                    <a
                      className="border-b border-line-strong text-ink transition-colors hover:border-rust hover:text-rust"
                      href="https://creativecommons.org/publicdomain/zero/1.0/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      CC0 1.0 text ↗
                    </a>
                    . Attribution is voluntary.
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <section
          aria-labelledby="changes-heading"
          className="py-[clamp(52px,7vw,86px)]"
        >
          <Container>
            <div className="grid gap-9 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
              <div>
                <SectionLabel number="03">Changes</SectionLabel>
                <h2
                  id="changes-heading"
                  className="mt-3 text-balance font-serif text-[clamp(2.25rem,4.6vw,3.5rem)] font-normal leading-[0.98] tracking-[-0.02em]"
                >
                  What MechKeys
                  <br />
                  <em className="italic text-rust">did to the files.</em>
                </h2>
              </div>

              <div className="border-t border-line-strong pt-4">
                <ul className="grid gap-3 text-[13.5px] leading-[1.7] text-muted">
                  <li>
                    Included packs were copied from, or converted from audio
                    published by, the upstream repositories and pages named
                    above.
                  </li>
                  <li>
                    <code className="font-mono text-[12px] text-ink">
                      pack.json
                    </code>{' '}
                    metadata was added for discovery, creator, license,
                    attribution, source, and verification status.
                  </li>
                  <li>
                    Packs are normalized at load time. Most bundled packs use
                    pack-level normalization to preserve relative key loudness.
                  </li>
                  <li>
                    No audio was re-recorded or re-licensed by MechKeys.
                  </li>
                </ul>

                <div className="mt-6 border-t border-line pt-4">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Removed local imports
                  </p>
                  <p className="mt-2 text-[12.5px] leading-[1.7] text-muted">
                    Five local imports were removed because their source pages
                    said Personal use only. Their audio is not in the project,
                    the Git tree, or any release artifact. The audit records the
                    evidence.
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <ContentFooter section="audio" />
    </>
  )
}
