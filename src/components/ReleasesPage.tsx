import { releaseAssetsUrl, releaseVersion, repoUrl } from '../data/links'
import { contentLinks } from '../lib/contentLinks'
import { ArrowRightIcon, DownloadIcon, LinuxIcon, WindowsIcon } from './Icons'
import { ContentFooter, ContentHeader } from './ContentChrome'
import { Container } from './Container'
import { SectionLabel } from './SectionLabel'
import { buttonClass } from './buttons'

const version = releaseVersion.replace(/^v/, '')

const assets = [
  {
    platform: 'Windows',
    kind: 'Installer',
    title: 'Windows installer',
    file: `MechKeys-${version}-Setup.exe`,
    note: 'Installs the app, shortcuts, and uninstaller.',
    icon: WindowsIcon,
  },
  {
    platform: 'Windows',
    kind: 'Portable',
    title: 'Windows portable',
    file: `MechKeys-${version}-onedir-win64.zip`,
    note: 'Unzip and run. No installer, no admin prompt.',
    icon: WindowsIcon,
  },
  {
    platform: 'Linux',
    kind: 'Portable',
    title: 'Linux portable',
    file: `MechKeys-${version}-linux-x86_64.tar.gz`,
    note: 'X11 and Wayland. evdev access required.',
    icon: LinuxIcon,
  },
  {
    platform: 'Linux',
    kind: 'Debian / Ubuntu',
    title: 'Debian / Ubuntu',
    file: `MechKeys-${version}-amd64.deb`,
    note: 'Installs the app and desktop entry.',
    icon: LinuxIcon,
  },
]

const verificationFiles = [
  {
    label: `SHA-256 checksums`,
    file: `SHA256SUMS-${version}.txt`,
    note: 'One hash per release file.',
  },
  {
    label: 'Signing status',
    file: 'SIGNING_STATUS.txt',
    note: 'Certificate subject and thumbprint.',
  },
  {
    label: 'Public certificate',
    file: 'MechKeys-code-signing.cer',
    note: 'Self-signed; install only if you trust it.',
  },
]

export function ReleasesPage() {
  const links = contentLinks('releases')

  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2.5 focus:text-[13px] focus:font-medium focus:text-paper"
        href="#releases-content"
      >
        Skip to content
      </a>

      <ContentHeader section="releases" />

      <main id="releases-content">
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
              <span className="text-muted">Releases</span>
            </nav>

            <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end lg:gap-20">
              <div>
                <SectionLabel flush>Releases</SectionLabel>
                <h1 className="mt-4 max-w-[12ch] text-balance font-serif text-[clamp(2.875rem,7vw,5.25rem)] font-normal leading-[0.94] tracking-[-0.03em]">
                  MechKeys
                  <br />
                  <em className="italic text-rust">{releaseVersion}.</em>
                </h1>
                <p className="mt-5 max-w-[58ch] text-[14px] leading-[1.72] text-muted text-pretty">
                  The current Windows and Linux builds, with every verification
                  file in one place. Choose the artifact for your system, check
                  the checksum, then run it.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    className={buttonClass('ink', 'md')}
                    href={`${releaseAssetsUrl}/MechKeys-${version}-Setup.exe`}
                  >
                    <WindowsIcon className="size-4" />
                    Windows installer
                  </a>
                  <a
                    className={buttonClass('outline', 'md')}
                    href={`${releaseAssetsUrl}/MechKeys-${version}-linux-x86_64.tar.gz`}
                  >
                    <LinuxIcon className="size-4" />
                    Linux tar.gz
                  </a>
                </div>
                <p className="mt-4 font-mono text-[9.5px] uppercase leading-[1.7] tracking-[0.05em] text-faint">
                  Windows artifacts are self-signed · Verify before running
                </p>
              </div>

              <dl className="grid grid-cols-1 gap-x-5 gap-y-4 border-t border-line-strong pt-4 sm:grid-cols-2">
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Version
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    {releaseVersion}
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
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Audio
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    WASAPI
                    <br />
                    PipeWire / PulseAudio / ALSA
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    License
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    <a
                      className="border-b border-line-strong text-ink transition-colors hover:border-rust hover:text-rust"
                      href={links.license}
                    >
                      MIT
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </Container>
        </section>

        <section
          aria-labelledby="builds-heading"
          className="border-b border-line py-[clamp(52px,7vw,86px)]"
        >
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line-strong pb-4">
              <div>
                <SectionLabel flush>Choose your build</SectionLabel>
                <h2
                  id="builds-heading"
                  className="mt-3 font-serif text-[clamp(2rem,3.6vw,2.75rem)] font-normal leading-[1.02] tracking-[-0.02em]"
                >
                  Four artifacts
                </h2>
              </div>
              <p className="max-w-[42ch] text-[12.5px] leading-[1.6] text-muted">
                Windows has an installer and a portable archive. Linux has a
                tarball and a Debian package.
              </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {assets.map((asset) => {
                const Icon = asset.icon
                return (
                  <article
                    className="flex flex-col border border-line bg-card p-5"
                    key={asset.file}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                        <Icon className="size-3.5" />
                        {asset.platform}
                      </span>
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-rust">
                        {asset.kind}
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-[clamp(22px,2.4vw,28px)] font-normal leading-[1.05]">
                      {asset.title}
                    </h3>
                    <p className="mt-2 flex-1 text-[12.5px] leading-[1.6] text-muted">
                      {asset.note}
                    </p>
                    <code className="mt-4 block break-all border-t border-line pt-3 font-mono text-[10px] leading-[1.5] text-faint">
                      {asset.file}
                    </code>
                    <a
                      className={`${buttonClass('outline', 'sm')} mt-4`}
                      href={`${releaseAssetsUrl}/${asset.file}`}
                    >
                      <DownloadIcon className="size-3.5" />
                      Download
                    </a>
                  </article>
                )
              })}
            </div>

            <p className="mt-6 border-t border-line pt-3 font-mono text-[9.5px] uppercase leading-[1.7] tracking-[0.06em] text-faint">
              Downloads are hosted on GitHub Releases. No account is required
              to download a public release.
            </p>
          </Container>
        </section>

        <section
          id="verify"
          aria-labelledby="verify-heading"
          className="scroll-mt-6 border-b border-line py-[clamp(52px,7vw,86px)]"
        >
          <Container>
            <div className="grid gap-9 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
              <div>
                <SectionLabel number="01">Verify</SectionLabel>
                <h2
                  id="verify-heading"
                  className="mt-3 text-balance font-serif text-[clamp(2.25rem,4.6vw,3.5rem)] font-normal leading-[0.98] tracking-[-0.02em]"
                >
                  Check the file
                  <br />
                  <em className="italic text-rust">before you run it.</em>
                </h2>
                <p className="mt-5 max-w-[42ch] text-[13.5px] leading-[1.7] text-muted text-pretty">
                  Compare the SHA-256 hash and read the signing status. Windows
                  may still show SmartScreen because the certificate is
                  self-signed.
                </p>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                  <a className="text-link" href={links.security}>
                    Read the security policy
                    <ArrowRightIcon className="size-3.5" />
                  </a>
                  <a
                    className="text-link"
                    href={`${repoUrl}/releases/tag/${releaseVersion}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Release notes ↗
                  </a>
                </div>
              </div>

              <div>
                <dl className="border-t border-line-strong">
                  {verificationFiles.map((item) => (
                    <div
                      className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 border-b border-line py-4"
                      key={item.file}
                    >
                      <div>
                        <dt className="font-serif text-[20px] leading-[1.1]">
                          {item.label}
                        </dt>
                        <dd className="mt-1 text-[12px] leading-[1.55] text-muted">
                          {item.note}
                        </dd>
                        <dd className="mt-1.5 break-all font-mono text-[10px] leading-[1.5] text-faint">
                          {item.file}
                        </dd>
                      </div>
                      <a
                        className="text-link whitespace-nowrap"
                        href={`${releaseAssetsUrl}/${item.file}`}
                      >
                        Download
                      </a>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 border border-rust/40 bg-rust/5 p-4">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-rust">
                    Self-signed disclosure
                  </p>
                  <p className="mt-2 text-[12.5px] leading-[1.65] text-muted">
                    The Windows binaries are self-signed. SmartScreen may warn;
                    choose More info, then Run anyway only after the checksum
                    matches. Checksums detect a corrupted or substituted
                    download, but they are not a substitute for a publicly
                    trusted certificate.
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <section
          aria-labelledby="requirements-heading"
          className="border-b border-line py-[clamp(52px,7vw,86px)]"
        >
          <Container>
            <div className="grid gap-9 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
              <div>
                <SectionLabel number="02">Requirements</SectionLabel>
                <h2
                  id="requirements-heading"
                  className="mt-3 text-balance font-serif text-[clamp(2.25rem,4.6vw,3.5rem)] font-normal leading-[0.98] tracking-[-0.02em]"
                >
                  Before
                  <br />
                  <em className="italic text-rust">you install.</em>
                </h2>
                <p className="mt-5 max-w-[42ch] text-[13.5px] leading-[1.7] text-muted text-pretty">
                  The full path from release file to first keypress is in the
                  installation guide.
                </p>
                <a className="text-link mt-5" href={links.guide}>
                  Installation guide
                  <ArrowRightIcon className="size-3.5" />
                </a>
              </div>

              <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
                <div className="border-t border-line pt-3">
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Windows
                  </dt>
                  <dd className="mt-1 text-[13.5px] leading-[1.6] text-ink">
                    Windows 10 or 11, x64
                  </dd>
                </div>
                <div className="border-t border-line pt-3">
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Linux
                  </dt>
                  <dd className="mt-1 text-[13.5px] leading-[1.6] text-ink">
                    x86_64, X11 or Wayland
                  </dd>
                </div>
                <div className="border-t border-line pt-3">
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Audio
                  </dt>
                  <dd className="mt-1 text-[13.5px] leading-[1.6] text-ink">
                    WASAPI
                    <br />
                    PipeWire, PulseAudio, or ALSA
                  </dd>
                </div>
                <div className="border-t border-line pt-3">
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Not supported
                  </dt>
                  <dd className="mt-1 text-[13.5px] leading-[1.6] text-ink">
                    macOS
                  </dd>
                </div>
              </dl>
            </div>
          </Container>
        </section>

        <section className="py-[clamp(52px,7vw,86px)]">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line-strong pb-4">
              <div>
                <SectionLabel flush>Keep reading</SectionLabel>
                <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,2.75rem)] font-normal leading-[1.02] tracking-[-0.02em]">
                  Release notes and older builds
                </h2>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                <a
                  className="text-link"
                  href={`${repoUrl}/releases/tag/${releaseVersion}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {releaseVersion} notes ↗
                </a>
                <a
                  className="text-link"
                  href={`${repoUrl}/releases`}
                  target="_blank"
                  rel="noreferrer"
                >
                  All releases ↗
                </a>
              </div>
            </div>
            <p className="mt-5 max-w-[72ch] text-[13px] leading-[1.7] text-muted">
              Full release notes, older versions, and generated changelogs live
              on GitHub. This page is the local list of files for this version.
            </p>
          </Container>
        </section>
      </main>

      <ContentFooter section="releases" />
    </>
  )
}
