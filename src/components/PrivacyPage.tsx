import type { ReactNode } from 'react'
import { repoUrl } from '../data/links'
import { contentLinks } from '../lib/contentLinks'
import { DownloadIcon } from './Icons'
import { ContentFooter, ContentHeader } from './ContentChrome'
import { Container } from './Container'
import { SectionLabel } from './SectionLabel'
import { buttonClass } from './buttons'

const contents = [
  { id: 'sees', label: 'What the hook sees' },
  { id: 'stores', label: 'What is never stored' },
  { id: 'logs', label: 'What the logs contain' },
  { id: 'per-app', label: 'Per-app auto-mute' },
  { id: 'network', label: 'What leaves your machine' },
  { id: 'verify', label: 'Verify it yourself' },
  { id: 'commitments', label: 'Commitments' },
]

const auditUrl = `${repoUrl}/blob/main/AUDIO_LICENSE_AUDIT.md`
const noticesUrl = `${repoUrl}/blob/main/sounds/packs/THIRD_PARTY_NOTICES.md`

const commitments = [
  ['Hook sees', 'A sound category'],
  ['Logs contain', 'Categories + timings'],
  ['Process match', 'Executable names only'],
  ['Network code', 'None'],
  ['Typed text', 'Never stored'],
  ['Account', 'None'],
  ['Telemetry', 'None'],
  ['License', 'MIT, including source'],
]

function PrivacySection({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="mt-12 scroll-mt-8 border-t border-line pt-8 first:mt-0 first:border-t-0 first:pt-0"
    >
      <h2
        id={`${id}-heading`}
        className="text-balance font-serif text-[clamp(2rem,3.6vw,2.75rem)] font-normal leading-[1.02] tracking-[-0.02em]"
      >
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  )
}

function Note({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mt-6 border-t border-line-strong pt-4">
      <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-rust">
        {label}
      </p>
      <div className="mt-2 text-[13px] leading-[1.7] text-muted">{children}</div>
    </div>
  )
}

export function PrivacyPage() {
  const links = contentLinks('privacy')

  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2.5 focus:text-[13px] focus:font-medium focus:text-paper"
        href="#privacy-content"
      >
        Skip to content
      </a>

      <ContentHeader section="privacy" />

      <main id="privacy-content">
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
              <span className="text-muted">Privacy & security</span>
            </nav>

            <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end lg:gap-20">
              <div>
                <SectionLabel flush>Privacy & security</SectionLabel>
                <h1 className="mt-4 max-w-[13ch] text-balance font-serif text-[clamp(2.875rem,7vw,5.25rem)] font-normal leading-[0.94] tracking-[-0.03em]">
                  The character
                  <br />
                  <em className="italic text-rust">is discarded.</em>
                </h1>
                <p className="mt-5 max-w-[58ch] text-[14px] leading-[1.72] text-muted text-pretty">
                  MechKeys needs to see key events to play a sound. It does not
                  need to know what you typed. This page documents exactly where
                  the line is, what is written locally, and how to check the
                  claims against the source.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a className={buttonClass('ink', 'md')} href={links.security}>
                    Read the security policy
                  </a>
                  <a
                    className={buttonClass('outline', 'md')}
                    href={repoUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Read the source
                  </a>
                </div>
              </div>

              <dl className="grid grid-cols-1 gap-x-5 gap-y-4 border-t border-line-strong pt-4 sm:grid-cols-2">
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Account
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    None
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Telemetry
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    None
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Network code
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    None in the background
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Typed text
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    Never stored
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-10 border-t border-line pt-3 font-mono text-[9.5px] uppercase tracking-[0.06em] text-faint">
              A keyboard hook is a serious thing to install. The boundary
              should be inspectable, not taken on trust.
            </div>
          </Container>
        </section>

        <div className="py-[clamp(52px,7vw,86px)]">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-16">
              <aside className="lg:sticky lg:top-6 lg:self-start">
                <nav
                  aria-label="On this page"
                  className="border-t border-line-strong pt-3"
                >
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-faint">
                    On this page
                  </p>
                  <ol className="mt-3 flex flex-wrap gap-x-4 gap-y-2 lg:flex-col lg:gap-2">
                    {contents.map((item) => (
                      <li key={item.id}>
                        <a
                          className="text-[12.5px] leading-[1.4] text-muted transition-colors hover:text-rust"
                          href={`#${item.id}`}
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </aside>

              <article className="min-w-0 max-w-[70ch]">
                <PrivacySection id="sees" title="What the hook sees">
                  <p className="text-[14px] leading-[1.75] text-muted">
                    MechKeys runs a keyboard-only listener: a Raw Input worker
                    on Windows, and evdev on Linux. It reads key events and maps
                    each key to a sound category; the mixer plays a sample. It
                    never blocks or modifies a keystroke.
                  </p>
                  <p className="mt-3 text-[14px] leading-[1.75] text-muted">
                    The worker ignores software-injected keys. The typed
                    character is discarded before it can be stored.
                  </p>
                  <dl className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                    <div className="border-t border-line pt-3">
                      <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                        Windows
                      </dt>
                      <dd className="mt-1 text-[13.5px] leading-[1.6] text-ink">
                        Keyboard-only Raw Input worker
                      </dd>
                    </div>
                    <div className="border-t border-line pt-3">
                      <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                        Linux
                      </dt>
                      <dd className="mt-1 text-[13.5px] leading-[1.6] text-ink">
                        evdev, on X11 and Wayland
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-5 text-[14px] leading-[1.75] text-muted">
                    An event becomes one of nine groups: regular, editing,
                    modifiers, navigation, function, media, numpad, mouse, and
                    locks. The group is all the mixer needs.
                  </p>
                </PrivacySection>

                <PrivacySection id="stores" title="What is never stored">
                  <ul className="grid gap-2.5 text-[14px] leading-[1.7] text-muted">
                    {[
                      'The typed character.',
                      'Physical key names.',
                      'Window titles.',
                      'Document names.',
                    ].map((item) => (
                      <li
                        className="grid grid-cols-[12px_minmax(0,1fr)] items-start gap-2.5"
                        key={item}
                      >
                        <span
                          className="mt-[9px] size-[5px] rounded-full bg-rust"
                          aria-hidden="true"
                        />
                        <span>
                          <strong className="font-medium text-ink">
                            {item}
                          </strong>{' '}
                          never reaches a log, a settings file, or the disk.
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Note label="The mechanism">
                    Classification happens at the hook. The character is
                    dropped there, before the mixer, the settings window, or any
                    log sees the event.
                  </Note>
                </PrivacySection>

                <PrivacySection id="logs" title="What the logs contain">
                  <p className="text-[14px] leading-[1.75] text-muted">
                    The local log is a debugging aid: a category and a timing.
                    It exists so a latency problem or a silent key group can be
                    diagnosed without guessing. It does not contain the typed
                    character or the physical key name.
                  </p>
                  <div className="mt-5 overflow-x-auto border border-line">
                    <table className="w-full border-collapse text-left text-[12.5px]">
                      <thead>
                        <tr className="border-b border-line-strong bg-paper-deep font-mono text-[9.5px] uppercase tracking-[0.08em] text-faint">
                          <th className="px-3 py-2.5 font-normal">Field</th>
                          <th className="px-3 py-2.5 font-normal">Example</th>
                          <th className="px-3 py-2.5 font-normal">
                            Contains typed text?
                          </th>
                        </tr>
                      </thead>
                      <tbody className="text-muted">
                        <tr className="border-b border-line">
                          <td className="px-3 py-2.5 text-ink">Category</td>
                          <td className="px-3 py-2.5 font-mono text-[11px]">
                            regular
                          </td>
                          <td className="px-3 py-2.5">No</td>
                        </tr>
                        <tr className="border-b border-line">
                          <td className="px-3 py-2.5 text-ink">Timing</td>
                          <td className="px-3 py-2.5 font-mono text-[11px]">
                            24 ms
                          </td>
                          <td className="px-3 py-2.5">No</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-2.5 text-ink">Key name</td>
                          <td className="px-3 py-2.5 font-mono text-[11px]">
                            not recorded
                          </td>
                          <td className="px-3 py-2.5">—</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-3 font-mono text-[9.5px] leading-[1.7] tracking-[0.04em] text-faint">
                    The log is local. Nothing is uploaded, and there is no
                    telemetry endpoint to receive it.
                  </p>
                </PrivacySection>

                <PrivacySection id="per-app" title="Per-app auto-mute">
                  <p className="text-[14px] leading-[1.75] text-muted">
                    Per-app auto-mute compares executable names only. That is
                    enough to silence MechKeys in a meeting app or a game. The
                    app does not read window titles or document names to do it.
                  </p>
                  <p className="mt-3 text-[14px] leading-[1.75] text-muted">
                    Mute rules are local configuration. They are not synced,
                    shared, or sent anywhere.
                  </p>
                </PrivacySection>

                <PrivacySection id="network" title="What leaves your machine">
                  <p className="text-[14px] leading-[1.75] text-muted">
                    Nothing. MechKeys has no background network code. The update
                    action opens GitHub in your browser; it does not phone home
                    first. Pack imports are local ZIP conversions.
                  </p>
                  <p className="mt-3 text-[14px] leading-[1.75] text-muted">
                    There is no account, no sync, and no telemetry. This website
                    ships without analytics or tracking scripts as well.
                  </p>
                  <Note label="The only network request">
                    In the app, a download starts when you click a release
                    link. That request goes to GitHub, in your browser, because
                    you asked for it.
                  </Note>
                </PrivacySection>

                <PrivacySection id="verify" title="Verify it yourself">
                  <p className="text-[14px] leading-[1.75] text-muted">
                    The source is MIT. You can read the hook, build the app, and
                    check the network surface yourself. The security policy and
                    the audio-license audit are in the repository next to the
                    code they describe.
                  </p>
                  <ul className="mt-5 border-t border-line-strong">
                    {[
                      {
                        label: 'Security policy',
                        href: links.security,
                        note: 'The threat model, reporting path, and supported versions.',
                      },
                      {
                        label: 'Source code',
                        href: repoUrl,
                        note: 'The Raw Input worker, evdev reader, mixer, and settings window.',
                      },
                      {
                        label: 'Audio license audit',
                        href: auditUrl,
                        note: 'Where each pack came from and what its license permits.',
                      },
                      {
                        label: 'Third-party audio notices',
                        href: noticesUrl,
                        note: 'Creator, copyright, and license for every bundled pack.',
                      },
                    ].map((item) => (
                      <li
                        className="border-b border-line py-4"
                        key={item.label}
                      >
                        <a
                          className="font-serif text-[21px] leading-[1.1] text-ink transition-colors hover:text-rust"
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {item.label} ↗
                        </a>
                        <p className="mt-1.5 text-[12.5px] leading-[1.6] text-muted">
                          {item.note}
                        </p>
                      </li>
                    ))}
                  </ul>
                </PrivacySection>

                <PrivacySection id="commitments" title="Commitments">
                  <dl className="grid gap-x-6 gap-y-0 sm:grid-cols-2">
                    {commitments.map(([label, value]) => (
                      <div
                        className="flex items-baseline justify-between gap-4 border-b border-line py-3"
                        key={label}
                      >
                        <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                          {label}
                        </dt>
                        <dd className="text-right text-[12.5px] leading-[1.5] text-ink">
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-5 text-[14px] leading-[1.75] text-muted">
                    Windows 10 and 11, plus Linux x86_64. macOS is not
                    supported, and the site does not imply that it is.
                  </p>
                </PrivacySection>
              </article>
            </div>
          </Container>
        </div>

        <section
          aria-labelledby="privacy-cta-heading"
          className="border-t border-line bg-ink-deep py-[clamp(56px,7vw,90px)] text-on-ink"
        >
          <Container>
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
              <div>
                <SectionLabel tone="ink">The short version</SectionLabel>
                <h2
                  id="privacy-cta-heading"
                  className="mt-3 max-w-[16ch] text-balance font-serif text-[clamp(2.5rem,5.4vw,4.125rem)] font-normal leading-[0.96] tracking-[-0.02em]"
                >
                  Hear the switch.
                  <br />
                  <em className="italic text-on-ink-accent">
                    Not the sentence.
                  </em>
                </h2>
                <p className="mt-4 max-w-[52ch] text-[13.5px] leading-[1.72] text-on-ink-muted">
                  No account. No telemetry. No typed text. The character is
                  discarded before it can be stored.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  className="inline-flex h-12 items-center justify-center gap-2.5 rounded-[3px] border border-on-ink/40 px-5 text-[13.5px] font-medium text-on-ink transition-[background-color,border-color,transform] duration-150 hover:border-on-ink hover:bg-on-ink/10 active:scale-[.98]"
                  href={links.releases}
                >
                  <DownloadIcon className="size-4" />
                  Download
                </a>
                <a
                  className="text-link text-link--light self-center"
                  href={links.guide}
                >
                  Installation guide
                </a>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <ContentFooter section="privacy" />
    </>
  )
}
