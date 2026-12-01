import type { SoundPack } from '../data/packs'

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="mb-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
        {label}
      </dt>
      <dd className="break-words text-[12px] leading-[1.35] text-ink">{value}</dd>
    </div>
  )
}

export function NowCard({ pack }: { pack: SoundPack }) {
  return (
    <div
      className="mt-6 grid gap-4 border-t border-line-strong pt-4 lg:grid-cols-[1.25fr_1fr] lg:gap-14"
      aria-live="polite"
      aria-atomic="true"
    >
      <div>
        <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
          Now on the desk
        </span>
        <p className="mt-1.5 max-w-[46ch] font-serif text-[clamp(18px,2vw,22px)] italic leading-[1.32] text-muted text-pretty">
          {pack.description}
        </p>
      </div>

      <dl className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-4">
        <Fact label="Creator" value={pack.author} />
        <Fact label="Samples" value={`${pack.samples} samples`} />
        <Fact label="License" value={pack.license} />
        <div className="min-w-0">
          <dt className="mb-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
            Source
          </dt>
          <dd className="truncate text-[12px] leading-[1.35]">
            <a
              href={pack.source}
              target="_blank"
              rel="noreferrer"
              className="border-b border-rust/35 text-rust transition-colors hover:border-rust"
            >
              Original ↗
            </a>
          </dd>
        </div>
      </dl>
    </div>
  )
}
