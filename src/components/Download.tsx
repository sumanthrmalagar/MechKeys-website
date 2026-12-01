import { LinuxIcon, WindowsIcon } from './Icons'
import { KeycapMark } from './KeycapMark'
import { Container } from './Container'
import { SectionLabel } from './SectionLabel'
import { buttonClass } from './buttons'

const repo = 'https://github.com/sumanthrmalagar/MechKeys'
const releases = `${repo}/releases/latest`
const version = 'v1.8.0'
const assets = `${repo}/releases/download/${version}`
const checksums = `${assets}/SHA256SUMS-1.8.0.txt`
const signing = `${assets}/SIGNING_STATUS.txt`

const steps = [
  {
    n: '01',
    title: 'Choose the build',
    body: 'Windows: Setup.exe installs, the onedir zip runs portable. Linux: .deb for Debian and Ubuntu, tar.gz anywhere else.',
  },
  {
    n: '02',
    title: 'Verify, then run',
    body: 'Compare the file against SHA256SUMS-1.8.0.txt. On Windows the build is self-signed: More info, then Run anyway.',
  },
  {
    n: '03',
    title: 'Pick a pack',
    body: 'Cherry MX Blue is the default. Change packs from the tray or the settings window; the app stays out of your way.',
  },
]

export function Download() {
  return (
    <section
      id="download"
      aria-labelledby="download-heading"
      className="py-[clamp(84px,10vw,138px)] text-center"
    >
      <Container>
        <KeycapMark large className="mx-auto" />
        <h2
          id="download-heading"
          className="mx-auto mt-6 max-w-[13ch] text-balance font-serif text-[clamp(2.875rem,7vw,5.25rem)] font-normal leading-[0.94] tracking-[-0.03em]"
        >
          Hear it on <em className="italic text-rust">your machine.</em>
        </h2>
        <SectionLabel number="05" className="justify-center">
          Download
        </SectionLabel>
        <p className="mx-auto mt-4 max-w-[46ch] text-[14px] leading-[1.65] text-muted text-pretty">
          A release, a pack, and every key you press starts to sound like yours.
          No account. No telemetry. No typed text.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
          <a
            className={buttonClass('ink', 'md')}
            href={releases}
            target="_blank"
            rel="noreferrer"
          >
            <WindowsIcon className="size-4" />
            Windows 10 / 11
          </a>
          <a
            className={buttonClass('outline', 'md')}
            href={releases}
            target="_blank"
            rel="noreferrer"
          >
            <LinuxIcon className="size-4" />
            Linux tar.gz / .deb
          </a>
        </div>

        <div className="mx-auto mt-10 max-w-[820px] border-t border-line-strong pt-6 text-left">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="font-serif text-[24px] font-normal leading-none">
              Before you install
            </h3>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
              {version} · Windows x64 · Linux x86_64
            </span>
          </div>

          <ol className="mt-5 grid gap-5 sm:grid-cols-3">
            {steps.map((step) => (
              <li key={step.n}>
                <span className="font-mono text-[9.5px] tracking-[0.1em] text-rust">
                  {step.n}
                </span>
                <h4 className="mt-1 font-serif text-[19px] font-normal leading-[1.1]">
                  {step.title}
                </h4>
                <p className="mt-1.5 text-[12.5px] leading-[1.6] text-muted">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-6 grid gap-1.5 border-t border-line pt-4 font-mono text-[9.5px] uppercase leading-[1.6] tracking-[0.06em] text-faint sm:grid-cols-2">
            <span>Windows 10 / 11, x64</span>
            <span>Linux x86_64 · X11 or Wayland</span>
            <span>PipeWire, PulseAudio, or ALSA</span>
            <span>No macOS build</span>
          </div>

          <p className="mt-4 max-w-[68ch] text-[12.5px] leading-[1.65] text-muted">
            Check the hash in{' '}
            <a
              className="border-b border-line-strong text-muted transition-colors hover:border-rust hover:text-rust"
              href={checksums}
              target="_blank"
              rel="noreferrer"
            >
              SHA256SUMS-1.8.0.txt
            </a>{' '}
            before running anything. The self-signed certificate is disclosed in{' '}
            <a
              className="border-b border-line-strong text-muted transition-colors hover:border-rust hover:text-rust"
              href={signing}
              target="_blank"
              rel="noreferrer"
            >
              SIGNING_STATUS.txt
            </a>
            . Full install, pack import, and troubleshooting notes live in the{' '}
            <a
              className="border-b border-line-strong text-muted transition-colors hover:border-rust hover:text-rust"
              href={`${repo}#readme`}
              target="_blank"
              rel="noreferrer"
            >
              manual
            </a>
            .
          </p>
        </div>

        <p className="mx-auto mt-8 max-w-[54ch] font-mono text-[9.5px] uppercase leading-[1.7] tracking-[0.07em] text-faint">
          {version} · MIT · SHA-256 checksums and signing status in every release
          <br />
          Windows builds are self-signed; verify the checksum before running.
          <br />
          <a
            className="border-b border-line-strong text-muted transition-colors hover:border-rust hover:text-rust"
            href={releases}
            target="_blank"
            rel="noreferrer"
          >
            GitHub Releases ↗
          </a>
        </p>
      </Container>
    </section>
  )
}
