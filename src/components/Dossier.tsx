import type { ReactNode } from 'react'
import type { SoundPack } from '../data/packs'
import { PlayIcon } from './Icons'
import { buttonClass } from './buttons'

function DossierRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="mb-1 font-mono text-[9.5px] uppercase tracking-[0.11em] text-faint">
        {label}
      </dt>
      <dd className="break-words text-[11.5px] leading-[1.45] text-ink">
        {children}
      </dd>
    </div>
  )
}

export function Dossier({
  pack,
  pageHref,
  onAudition,
}: {
  pack: SoundPack
  pageHref: string
  onAudition: () => void
}) {
  return (
    <aside
      className="relative border border-line-strong bg-card p-6 print-shadow"
      aria-label="Selected pack dossier"
    >
      {pack.verified ? (
        <span className="absolute right-[17px] top-[17px] -rotate-3 border border-rust/60 bg-rust/5 px-1.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-rust">
          License verified
        </span>
      ) : null}

      <p className="mb-5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-faint">
        Pack dossier
      </p>

      <h3 className="mb-2.5 max-w-[14ch] font-serif text-[clamp(28px,3vw,36px)] font-normal leading-[1.02] tracking-[-0.01em]">
        {pack.name}
      </h3>
      <p className="mb-5 text-[12.5px] leading-[1.65] text-muted lg:min-h-[62px]">
        {pack.description}
      </p>

      <dl className="mb-5 grid grid-cols-2 gap-x-4 gap-y-3.5 border-t border-line pt-4">
        <DossierRow label="Creator">{pack.author}</DossierRow>
        <DossierRow label="License">{pack.license}</DossierRow>
        <DossierRow label="Copyright">{pack.copyright}</DossierRow>
        <DossierRow label="Samples">{pack.samples} samples</DossierRow>
      </dl>

      <div className="mb-5 flex flex-col items-start gap-1.5">
        <a
          className="inline-flex items-center gap-1.5 border-b border-line py-1 font-mono text-[10px] tracking-[0.06em] text-ink hover:border-rust hover:text-rust"
          href={pageHref}
        >
          Full pack page →
        </a>
        <a
          className="inline-flex items-center gap-1.5 border-b border-line py-1 font-mono text-[10px] tracking-[0.06em] text-muted hover:border-rust hover:text-rust"
          href={pack.source}
          target="_blank"
          rel="noreferrer"
        >
          Original source ↗
        </a>
        <a
          className="inline-flex items-center gap-1.5 border-b border-line py-1 font-mono text-[10px] tracking-[0.06em] text-muted hover:border-rust hover:text-rust"
          href={pack.licenseUrl}
          target="_blank"
          rel="noreferrer"
        >
          License document ↗
        </a>
      </div>

      <button
        type="button"
        onClick={onAudition}
        className={buttonClass('outline', 'sm', 'w-full')}
      >
        <PlayIcon className="size-3.5" />
        Audition this pack
      </button>

      <p className="mt-3.5 font-mono text-[9.5px] leading-[1.65] tracking-[0.04em] text-faint">
        MechKeys did not record these packs. The upstream publisher asserts the
        recording rights; every WAV was checked against the source. Evidence
        lives in AUDIO_LICENSE_AUDIT.md and the pack notices.
      </p>
    </aside>
  )
}
