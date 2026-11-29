import { LinuxIcon, WindowsIcon } from './Icons'
import { KeycapMark } from './KeycapMark'
import { Container } from './Container'
import { SectionLabel } from './SectionLabel'
import { buttonClass } from './buttons'

const releases = 'https://github.com/sumanthrmalagar/MechKeys/releases/latest'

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

        <p className="mx-auto mt-5 max-w-[54ch] font-mono text-[8px] uppercase leading-[1.7] tracking-[0.07em] text-faint">
          v1.8.0 · MIT · SHA-256 checksums and signing status in every release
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
