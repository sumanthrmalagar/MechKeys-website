import { latestReleaseUrl } from '../data/links'
import { ArrowUpRightIcon, DownloadIcon } from './Icons'
import { buttonClass } from './buttons'
import { Container } from './Container'

export function Hero() {
  return (
    <section id="top" className="pt-[clamp(3.5rem,7vw,5.5rem)] text-center">
      <Container>
        <h1 className="mx-auto max-w-[15ch] text-balance font-serif text-[clamp(3.25rem,9.6vw,8rem)] font-normal leading-[0.9] tracking-[-0.025em]">
          Every key,
          <br />
          <em className="italic text-rust">in its own voice.</em>
        </h1>

        <p className="mx-auto mt-6 max-w-[58ch] text-pretty text-[clamp(14.5px,1.35vw,16.5px)] leading-[1.68] text-muted">
          MechKeys plays the sound of the switch you chose under every keypress
          — across your whole Windows or Linux system, without touching a single
          keystroke.{' '}
          <strong className="font-medium text-ink">
            Eleven recorded packs. One quiet tray app.
          </strong>
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
          <a
            className={buttonClass('ink', 'md')}
            href={latestReleaseUrl}
            target="_blank"
            rel="noreferrer"
          >
            <DownloadIcon className="size-4" />
            Download
          </a>
          <a
            className="text-link"
            href="https://github.com/sumanthrmalagar/MechKeys"
            target="_blank"
            rel="noreferrer"
          >
            Read the source
            <ArrowUpRightIcon className="size-3.5" />
          </a>
        </div>

        <p className="mt-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
          <b className="font-medium text-muted">Windows + Linux</b>
          <span aria-hidden="true" className="text-line-strong">
            ·
          </span>
          <b className="font-medium text-muted">v1.8.0</b>
          <span aria-hidden="true" className="text-line-strong">
            ·
          </span>
          <span>11 licensed packs</span>
          <span aria-hidden="true" className="text-line-strong">
            ·
          </span>
          <span>no account, no telemetry</span>
        </p>
      </Container>
    </section>
  )
}
