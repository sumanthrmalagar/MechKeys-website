import type { ReactNode } from 'react'
import { repoUrl, releaseVersion } from '../data/links'
import { contentLinks } from '../lib/contentLinks'
import { ArrowRightIcon, DownloadIcon } from './Icons'
import { ContentFooter, ContentHeader } from './ContentChrome'
import { Container } from './Container'
import { SectionLabel } from './SectionLabel'
import { buttonClass } from './buttons'

const contents = [
  { id: 'report', label: 'Reporting a vulnerability' },
  { id: 'versions', label: 'Supported versions' },
  { id: 'signing', label: 'Release signing' },
  { id: 'scope', label: 'Scope' },
  { id: 'disclosure', label: 'Disclosure' },
]

const securityTabUrl = `${repoUrl}/security`

const usefulReports = [
  'Unintended network activity or telemetry.',
  'Keystroke or typed-text disclosure through logs, traces, or diagnostics.',
  'Path traversal, archive extraction, or resource exhaustion in pack imports.',
  'Privilege escalation, unsafe startup entries, or installer issues.',
  'Code execution through configuration or update paths.',
]

function SecuritySection({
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

export function SecurityPage() {
  const links = contentLinks('security')
  const version = releaseVersion.replace(/^v/, '')

  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2.5 focus:text-[13px] focus:font-medium focus:text-paper"
        href="#security-content"
      >
        Skip to content
      </a>

      <ContentHeader section="security" />

      <main id="security-content">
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
              <span className="text-muted">Security</span>
            </nav>

            <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end lg:gap-20">
              <div>
                <SectionLabel flush>Security</SectionLabel>
                <h1 className="mt-4 max-w-[12ch] text-balance font-serif text-[clamp(2.875rem,7vw,5.25rem)] font-normal leading-[0.94] tracking-[-0.03em]">
                  Report privately.
                  <br />
                  <em className="italic text-rust">Verify the build.</em>
                </h1>
                <p className="mt-5 max-w-[58ch] text-[14px] leading-[1.72] text-muted text-pretty">
                  MechKeys is a local tray app with a keyboard hook. This page
                  covers how to report a vulnerability, which versions receive
                  fixes, how releases are signed, and what is in scope.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    className={buttonClass('ink', 'md')}
                    href={securityTabUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Report a vulnerability ↗
                  </a>
                  <a
                    className={buttonClass('outline', 'md')}
                    href={`${links.releases}#verify`}
                  >
                    <DownloadIcon className="size-4" />
                    Verify a download
                  </a>
                </div>
              </div>

              <dl className="grid grid-cols-1 gap-x-5 gap-y-4 border-t border-line-strong pt-4 sm:grid-cols-2">
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Supported
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    Latest release
                    <br />
                    currently {version}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Reporting
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    GitHub private advisory
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Windows signing
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    Self-signed
                    <br />
                    checksum + certificate
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Scope
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    Local user process
                    <br />
                    not a privilege boundary
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-10 border-t border-line pt-3 font-mono text-[9.5px] uppercase tracking-[0.06em] text-faint">
              Please do not open a public issue for a vulnerability before it
              has been reviewed.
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
                <SecuritySection id="report" title="Reporting a vulnerability">
                  <p className="text-[14px] leading-[1.75] text-muted">
                    Report security issues privately through GitHub&rsquo;s
                    <strong className="font-medium text-ink">
                      {' '}
                      Report a vulnerability
                    </strong>{' '}
                    button on the repository&rsquo;s{' '}
                    <a
                      className="border-b border-line-strong text-ink transition-colors hover:border-rust hover:text-rust"
                      href={securityTabUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Security tab ↗
                    </a>
                    . Do not open a public issue before the report has been
                    reviewed.
                  </p>
                  <p className="mt-3 text-[14px] leading-[1.75] text-muted">
                    Include the affected version and platform, steps to
                    reproduce, expected and observed behavior, and any relevant
                    logs or configuration with personal paths removed.
                  </p>
                  <Note label="Diagnostic bundles">
                    Do not attach a diagnostic bundle until it has been reviewed
                    for personal information. Diagnostics never contain typed
                    text, but they can include device names, pack names, profile
                    names, and local paths.
                  </Note>
                </SecuritySection>

                <SecuritySection id="versions" title="Supported versions">
                  <p className="text-[14px] leading-[1.75] text-muted">
                    MechKeys currently supports the latest release, {version}.
                    Older releases may not receive security fixes. The current
                    release and its verification files are on the{' '}
                    <a className="text-link" href={links.releases}>
                      releases page
                    </a>
                    .
                  </p>
                  <dl className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                    <div className="border-t border-line pt-3">
                      <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                        Supported
                      </dt>
                      <dd className="mt-1 text-[13.5px] leading-[1.6] text-ink">
                        {releaseVersion} (latest)
                      </dd>
                    </div>
                    <div className="border-t border-line pt-3">
                      <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                        Older releases
                      </dt>
                      <dd className="mt-1 text-[13.5px] leading-[1.6] text-ink">
                        May not receive fixes
                      </dd>
                    </div>
                  </dl>
                </SecuritySection>

                <SecuritySection id="signing" title="Release signing">
                  <p className="text-[14px] leading-[1.75] text-muted">
                    Windows release binaries are self-signed with the project
                    certificate. A self-signed certificate is not trusted by
                    Windows by default, so SmartScreen may still show an
                    unknown-publisher warning.
                  </p>
                  <p className="mt-3 text-[14px] leading-[1.75] text-muted">
                    Verify the SHA-256 checksum and the certificate thumbprint
                    in <code className="font-mono text-[12px] text-ink">SIGNING_STATUS.txt</code>.
                    The public certificate is attached to the release as{' '}
                    <code className="font-mono text-[12px] text-ink">MechKeys-code-signing.cer</code>.
                    Install it only if you trust the publisher.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                    <a className="text-link" href={`${links.releases}#verify`}>
                      Checksums and signing status
                      <ArrowRightIcon className="size-3.5" />
                    </a>
                    <a
                      className="text-link"
                      href={`${repoUrl}/blob/main/SECURITY.md`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Full policy on GitHub ↗
                    </a>
                  </div>
                  <Note label="What checksums prove">
                    Checksums detect a corrupted or substituted download; they
                    are not a substitute for a publicly trusted certificate.
                  </Note>
                </SecuritySection>

                <SecuritySection id="scope" title="Scope">
                  <p className="text-[14px] leading-[1.75] text-muted">
                    MechKeys runs locally as the signed-in user. It is not a
                    privilege boundary and does not claim to protect against
                    malware already running in the same user account. Reports
                    about that trust model, or about deliberately modified local
                    configuration, are usually out of scope.
                  </p>
                  <p className="mt-4 font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Useful reports
                  </p>
                  <ul className="mt-2 grid gap-2.5 text-[14px] leading-[1.7] text-muted">
                    {usefulReports.map((item) => (
                      <li
                        className="grid grid-cols-[12px_minmax(0,1fr)] items-start gap-2.5"
                        key={item}
                      >
                        <span
                          className="mt-[9px] size-[5px] rounded-full bg-rust"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[14px] leading-[1.75] text-muted">
                    For the data-handling model, see the{' '}
                    <a className="text-link" href={links.privacy}>
                      privacy page
                    </a>
                    .
                  </p>
                </SecuritySection>

                <SecuritySection id="disclosure" title="Disclosure">
                  <p className="text-[14px] leading-[1.75] text-muted">
                    After a report is confirmed, a fix and advisory will be
                    prepared before public details are shared. Credit is given
                    on request.
                  </p>

                </SecuritySection>
              </article>
            </div>
          </Container>
        </div>
      </main>

      <ContentFooter section="security" />
    </>
  )
}
