import type { ReactNode } from 'react'
import {
  checksumsUrl,
  latestReleaseUrl,
  releaseVersion,
  signingStatusUrl,
} from '../data/links'
import { LinuxIcon, WindowsIcon } from './Icons'
import { KeycapMark } from './KeycapMark'
import { Container } from './Container'
import { SectionLabel } from './SectionLabel'
import { buttonClass } from './buttons'

const inlineLink =
  'border-b border-line-strong text-muted transition-colors hover:border-rust hover:text-rust'

const steps: { n: string; title: string; body: ReactNode }[] = [
  {
    n: '01',
    title: 'Choose the build',
    body: 'Windows: Setup.exe installs, the onedir zip runs portable. Linux: .deb for Debian and Ubuntu, tar.gz anywhere else.',
  },
  {
    n: '02',
    title: 'Verify, then run',
    body: (
      <>
        Compare the file against{' '}
        <a
          className={inlineLink}
          href={checksumsUrl}
          target="_blank"
          rel="noreferrer"
        >
          SHA256SUMS-1.8.0.txt
        </a>
        . On Windows the build is self-signed: read the{' '}
        <a
          className={inlineLink}
          href={signingStatusUrl}
          target="_blank"
          rel="noreferrer"
        >
          signing status
        </a>
        , choose More info, then Run anyway.
      </>
    ),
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
            href={latestReleaseUrl}
            target="_blank"
            rel="noreferrer"
          >
            <WindowsIcon className="size-4" />
            Windows 10 / 11
          </a>
          <a
            className={buttonClass('outline', 'md')}
            href={latestReleaseUrl}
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
              {releaseVersion}
            </span>
          </div>

          <ol className="mt-6 grid border-t border-line sm:grid-cols-3">
            {steps.map((step, index) => (
              <li
                key={step.n}
                className={[
                  'border-b border-line py-4 last:border-b-0 sm:border-b-0 sm:py-5',
                  index > 0 ? 'sm:border-l sm:pl-5' : '',
                  index < steps.length - 1 ? 'sm:pr-5' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <span className="font-mono text-[9.5px] tracking-[0.1em] text-rust">
                  {step.n}
                </span>
                <h4 className="mt-1 font-serif text-[19px] font-normal leading-[1.1]">
                  {step.title}
                </h4>
                <p className="mt-2 text-[12.5px] leading-[1.6] text-muted text-pretty">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}
