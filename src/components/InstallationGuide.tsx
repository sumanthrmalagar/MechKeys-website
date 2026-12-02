import type { ReactNode } from 'react'
import {
  checksumsUrl,
  latestReleaseUrl,
  manualUrl,
  releaseVersion,
  repoUrl,
  signingStatusUrl,
} from '../data/links'
import { DownloadIcon } from './Icons'
import { KeycapMark } from './KeycapMark'
import { Container } from './Container'
import { buttonClass } from './buttons'

const contents = [
  { id: 'requirements', label: 'Requirements' },
  { id: 'choose-build', label: 'Choose your build' },
  { id: 'verify', label: 'Verify the download' },
  { id: 'windows', label: 'Windows install' },
  { id: 'linux', label: 'Linux install' },
  { id: 'first-run', label: 'First run' },
  { id: 'packs', label: 'Sound packs' },
  { id: 'troubleshooting', label: 'Troubleshooting' },
  { id: 'uninstall', label: 'Uninstall' },
]

const linkClass =
  'border-b border-line-strong text-ink transition-colors hover:border-rust hover:text-rust'

const codeClass =
  'border border-line bg-paper-deep px-1 py-0.5 font-mono text-[0.92em] text-ink'

function GuideHeader() {
  return (
    <header id="top" className="border-b border-line">
      <Container className="flex h-[76px] items-center gap-3 lg:h-[84px]">
        <a
          className="inline-flex flex-none items-center gap-2.5"
          href="./index.html"
          aria-label="MechKeys home"
        >
          <KeycapMark />
          <span className="hidden font-serif text-[25px] leading-none tracking-[-0.01em] min-[400px]:inline">
            MechKeys
          </span>
        </a>
        <a className="nav-link ml-auto" href="./index.html">
          Back to site
        </a>
      </Container>
    </header>
  )
}

function GuideFooter() {
  return (
    <footer className="border-t border-line-strong py-8">
      <Container className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-faint">
          MechKeys · Installation Guide
        </p>
        <nav
          aria-label="Guide footer"
          className="flex flex-wrap gap-x-5 gap-y-2 text-[11.5px] text-muted"
        >
          <a className="transition-colors hover:text-rust" href="./index.html">
            Home
          </a>
          <a
            className="transition-colors hover:text-rust"
            href={repoUrl}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            className="transition-colors hover:text-rust"
            href={latestReleaseUrl}
            target="_blank"
            rel="noreferrer"
          >
            Releases
          </a>
          <a
            className="transition-colors hover:text-rust"
            href={manualUrl}
            target="_blank"
            rel="noreferrer"
          >
            Manual
          </a>
          <a className="transition-colors hover:text-rust" href="#top">
            Back to top ↑
          </a>
        </nav>
      </Container>
    </footer>
  )
}

function GuideSection({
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

function StepList({ items }: { items: ReactNode[] }) {
  return (
    <ol className="mt-5 space-y-4">
      {items.map((item, index) => (
        <li
          className="grid grid-cols-[26px_minmax(0,1fr)] gap-3"
          key={index}
        >
          <span className="pt-0.5 font-mono text-[10px] tracking-[0.1em] text-rust">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div className="text-[14px] leading-[1.75] text-muted">{item}</div>
        </li>
      ))}
    </ol>
  )
}

function CodeBlock({ children }: { children: ReactNode }) {
  return (
    <pre
      className="mt-3 overflow-x-auto border border-line bg-paper-deep p-3.5 font-mono text-[11.5px] leading-[1.7] text-ink"
      tabIndex={0}
    >
      <code>{children}</code>
    </pre>
  )
}

function Note({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <div className="mt-6 border-t border-line-strong pt-4">
      <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-rust">
        {label}
      </p>
      <div className="mt-2 text-[13px] leading-[1.7] text-muted">
        {children}
      </div>
    </div>
  )
}

export function InstallationGuide() {
  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2.5 focus:text-[13px] focus:font-medium focus:text-paper"
        href="#guide-content"
      >
        Skip to content
      </a>

      <GuideHeader />

      <main id="guide-content">
        <section className="border-b border-line py-[clamp(56px,7vw,90px)]">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end lg:gap-20">
              <div>
                <h1 className="max-w-[12ch] text-balance font-serif text-[clamp(2.875rem,7vw,5.25rem)] font-normal leading-[0.94] tracking-[-0.03em]">
                  Installation Guide
                </h1>
                <p className="mt-5 max-w-[56ch] text-[14px] leading-[1.72] text-muted text-pretty">
                  From the release page to your first keypress. Choose the
                  right build for your system, verify what you downloaded, and
                  get sound running on Windows or Linux.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    className={buttonClass('ink', 'md')}
                    href={latestReleaseUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <DownloadIcon className="size-4" />
                    Download latest
                  </a>
                  <a
                    className="text-link"
                    href={manualUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Read the manual
                  </a>
                </div>
              </div>

              <dl className="grid grid-cols-1 gap-x-5 gap-y-4 border-t border-line-strong pt-4 sm:grid-cols-2">
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Release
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
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">MIT</dd>
                </div>
              </dl>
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
                <GuideSection id="requirements" title="Requirements">
                  <p className="text-[14px] leading-[1.75] text-muted">
                    MechKeys runs on 64-bit desktop systems. It needs no
                    account, keeps no typed text, and does not run background
                    network code.
                  </p>
                  <dl className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2">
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
                </GuideSection>

                <GuideSection id="choose-build" title="Choose your build">
                  <p className="text-[14px] leading-[1.75] text-muted">
                    Open the{' '}
                    <a
                      className={linkClass}
                      href={latestReleaseUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      latest release
                    </a>{' '}
                    and choose the file for your system. The release page shows
                    the current filenames; use the files listed there.
                  </p>

                  <div
                    className="mt-5 overflow-x-auto border border-line"
                    role="region"
                    aria-label="MechKeys build options"
                    tabIndex={0}
                  >
                    <table className="w-full min-w-[560px] border-collapse text-left text-[12.5px]">
                      <caption className="sr-only">
                        Choose a MechKeys build for Windows or Linux
                      </caption>
                      <thead>
                        <tr className="border-b border-line-strong">
                          <th
                            className="px-3 py-2.5 text-left font-mono text-[9.5px] font-normal uppercase tracking-[0.1em] text-faint"
                            scope="col"
                          >
                            System
                          </th>
                          <th
                            className="px-3 py-2.5 text-left font-mono text-[9.5px] font-normal uppercase tracking-[0.1em] text-faint"
                            scope="col"
                          >
                            Recommended
                          </th>
                          <th
                            className="px-3 py-2.5 text-left font-mono text-[9.5px] font-normal uppercase tracking-[0.1em] text-faint"
                            scope="col"
                          >
                            Portable
                          </th>
                        </tr>
                      </thead>
                      <tbody className="text-muted">
                        <tr className="border-b border-line">
                          <th
                            className="px-3 py-3 text-left font-medium text-ink"
                            scope="row"
                          >
                            Windows 10 / 11
                          </th>
                          <td className="px-3 py-3">
                            <strong className="font-medium text-ink">
                              Setup.exe
                            </strong>{' '}
                            installer
                          </td>
                          <td className="px-3 py-3">onedir zip</td>
                        </tr>
                        <tr>
                          <th
                            className="px-3 py-3 text-left font-medium text-ink"
                            scope="row"
                          >
                            Linux x86_64
                          </th>
                          <td className="px-3 py-3">
                            <strong className="font-medium text-ink">
                              .deb
                            </strong>{' '}
                            for Debian / Ubuntu
                          </td>
                          <td className="px-3 py-3">
                            tar.gz for other distributions
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </GuideSection>

                <GuideSection id="verify" title="Verify the download">
                  <p className="text-[14px] leading-[1.75] text-muted">
                    Download{' '}
                    <a
                      className={linkClass}
                      href={checksumsUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      SHA256SUMS-1.8.0.txt
                    </a>{' '}
                    from the same release. Compare the hash of the file you
                    downloaded with the matching line.
                  </p>

                  <p className="mt-5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Windows PowerShell
                  </p>
                  <CodeBlock>Get-FileHash .\Setup.exe -Algorithm SHA256</CodeBlock>

                  <p className="mt-5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Linux
                  </p>
                  <CodeBlock>sha256sum ./MechKeys-file</CodeBlock>
                  <p className="mt-2 text-[12px] leading-[1.6] text-faint">
                    Use the filename you downloaded in both examples.
                  </p>

                  <Note label="Windows note">
                    The Windows build is self-signed. Verify the checksum first,
                    then choose More info, then Run anyway in SmartScreen. The
                    certificate is disclosed in the{' '}
                    <a
                      className={linkClass}
                      href={signingStatusUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      signing status
                    </a>
                    .
                  </Note>
                </GuideSection>

                <GuideSection id="windows" title="Windows install">
                  <h3 className="font-serif text-[22px] font-normal leading-[1.1]">
                    Installer
                  </h3>
                  <StepList
                    items={[
                      <>
                        Download <code className={codeClass}>Setup.exe</code>{' '}
                        from the{' '}
                        <a
                          className={linkClass}
                          href={latestReleaseUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          latest release
                        </a>
                        .
                      </>,
                      <>
                        Run{' '}
                        <code className={codeClass}>Setup.exe</code> and follow
                        the installer.
                      </>,
                      'If SmartScreen appears, verify the checksum first, then choose More info and Run anyway.',
                      'Finish setup and launch MechKeys from the Start menu.',
                    ]}
                  />

                  <h3 className="mt-8 font-serif text-[22px] font-normal leading-[1.1]">
                    Portable
                  </h3>
                  <StepList
                    items={[
                      'Download the onedir zip from the release page.',
                      'Extract the whole folder. Do not run the app from inside the archive.',
                      'Launch the executable inside the extracted folder. Keep the folder together with its files.',
                    ]}
                  />

                  <p className="mt-5 text-[13px] leading-[1.7] text-muted">
                    MechKeys is designed to stay in the tray. Closing the
                    settings window is not the same as quitting the app.
                  </p>
                </GuideSection>

                <GuideSection id="linux" title="Linux install">
                  <h3 className="font-serif text-[22px] font-normal leading-[1.1]">
                    Debian / Ubuntu
                  </h3>
                  <StepList
                    items={[
                      'Download the .deb from the release page.',
                      'Open a terminal in the folder containing the file.',
                      'Install it with your package manager.',
                    ]}
                  />
                  <CodeBlock>sudo apt install ./MechKeys.deb</CodeBlock>
                  <p className="mt-2 text-[12px] leading-[1.6] text-faint">
                    Replace MechKeys.deb with the file you downloaded.
                  </p>

                  <h3 className="mt-8 font-serif text-[22px] font-normal leading-[1.1]">
                    Other distributions
                  </h3>
                  <StepList
                    items={[
                      'Download the tar.gz from the release page.',
                      'Extract the archive into a folder you keep.',
                      'Launch the executable inside the extracted folder. Keep the folder together with its files.',
                    ]}
                  />
                  <CodeBlock>tar -xzf ./MechKeys-*.tar.gz</CodeBlock>

                  <Note label="Linux input note">
                    MechKeys reads keyboard input through evdev. If keypresses
                    are not detected, check that your user can read the
                    relevant input devices, and follow the Linux permissions
                    notes in the{' '}
                    <a
                      className={linkClass}
                      href={manualUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      manual
                    </a>
                    .
                  </Note>
                </GuideSection>

                <GuideSection id="first-run" title="First run">
                  <StepList
                    items={[
                      'Launch MechKeys. The settings window opens and the app stays available from the tray.',
                      'Open Sound pack, choose a pack, and use the preview to hear it before committing.',
                      'Open Audio and select the output device and backend for your system.',
                      'Open Categories to adjust gain for each key group, then test by typing in another app.',
                      'Close the settings window when you are done. Reopen it from the tray; use the tray menu to quit.',
                    ]}
                  />
                  <p className="mt-4 text-[13px] leading-[1.7] text-muted">
                    Cherry MX Blue is the default pack. The character you type
                    is discarded; only the sound category is used.
                  </p>
                </GuideSection>

                <GuideSection id="packs" title="Sound packs">
                  <p className="text-[14px] leading-[1.75] text-muted">
                    MechKeys includes eleven licensed packs. Cherry MX Blue is
                    the default; switch packs from the settings window or the
                    tray.
                  </p>
                  <StepList
                    items={[
                      'Open Pack Manager from the settings window.',
                      'Choose import and select a local pack ZIP.',
                      'The pack is converted locally and added to the library. Nothing is uploaded.',
                    ]}
                  />
                  <p className="mt-4 text-[13px] leading-[1.7] text-muted">
                    Profiles store the active pack, volume, pitch, and key-up
                    setup. Apply them from the tray or the command line.
                  </p>
                </GuideSection>

                <GuideSection id="troubleshooting" title="Troubleshooting">
                  <dl className="mt-5 space-y-5">
                    <div className="border-t border-line pt-4">
                      <dt className="text-[14px] font-medium text-ink">
                        No sound
                      </dt>
                      <dd className="mt-1 text-[13.5px] leading-[1.7] text-muted">
                        Check the sound toggle and volume in MechKeys, then the
                        selected output device and category gain. Test a pack in
                        Sound pack.
                      </dd>
                    </div>
                    <div className="border-t border-line pt-4">
                      <dt className="text-[14px] font-medium text-ink">
                        Windows shows a SmartScreen warning
                      </dt>
                      <dd className="mt-1 text-[13.5px] leading-[1.7] text-muted">
                        The build is self-signed. Verify the checksum, read the{' '}
                        <a
                          className={linkClass}
                          href={signingStatusUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          signing status
                        </a>
                        , then choose More info and Run anyway.
                      </dd>
                    </div>
                    <div className="border-t border-line pt-4">
                      <dt className="text-[14px] font-medium text-ink">
                        Linux does not detect keypresses
                      </dt>
                      <dd className="mt-1 text-[13.5px] leading-[1.7] text-muted">
                        Check that your user can read input devices and follow
                        the Linux permissions notes in the{' '}
                        <a
                          className={linkClass}
                          href={manualUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          manual
                        </a>
                        .
                      </dd>
                    </div>
                    <div className="border-t border-line pt-4">
                      <dt className="text-[14px] font-medium text-ink">
                        Audio sounds wrong or is missing on Linux
                      </dt>
                      <dd className="mt-1 text-[13.5px] leading-[1.7] text-muted">
                        Select the correct PipeWire, PulseAudio, or ALSA output
                        in the app and check the system mixer for that device.
                      </dd>
                    </div>
                  </dl>
                </GuideSection>

                <GuideSection id="uninstall" title="Uninstall">
                  <dl className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                    <div className="border-t border-line pt-3">
                      <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                        Windows, installed
                      </dt>
                      <dd className="mt-1 text-[13.5px] leading-[1.6] text-ink">
                        Settings → Apps → Installed apps → MechKeys → Uninstall.
                      </dd>
                    </div>
                    <div className="border-t border-line pt-3">
                      <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                        Windows, portable
                      </dt>
                      <dd className="mt-1 text-[13.5px] leading-[1.6] text-ink">
                        Delete the extracted folder.
                      </dd>
                    </div>
                    <div className="border-t border-line pt-3">
                      <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                        Linux, package
                      </dt>
                      <dd className="mt-1 text-[13.5px] leading-[1.6] text-ink">
                        Remove the package with your package manager.
                      </dd>
                    </div>
                    <div className="border-t border-line pt-3">
                      <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                        Linux, tar.gz
                      </dt>
                      <dd className="mt-1 text-[13.5px] leading-[1.6] text-ink">
                        Delete the extracted folder.
                      </dd>
                    </div>
                  </dl>
                </GuideSection>

              </article>
            </div>
          </Container>
        </div>
      </main>

      <GuideFooter />
    </>
  )
}
