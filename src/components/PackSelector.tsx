import type { SoundPack } from '../data/packs'
import { ArrowRightIcon } from './Icons'

export function PackSelector({
  featured,
  activeId,
  onSelect,
  onPrefetch,
}: {
  featured: SoundPack[]
  activeId: string
  onSelect: (id: string) => void
  onPrefetch: (id: string) => void
}) {
  return (
    <aside className="min-w-0" aria-label="Choose a sound pack">
      <p className="mb-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
        <span>Choose a switch</span>
        <span>{String(featured.length).padStart(2, '0')}</span>
      </p>

      <ol className="pack-selector-list">
        {featured.map((pack, index) => {
          const active = pack.id === activeId
          return (
            <li className="pack-selector-item" key={pack.id}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => onSelect(pack.id)}
                onPointerEnter={() => onPrefetch(pack.id)}
                onFocus={() => onPrefetch(pack.id)}
                className={`pack-selector-row ${active ? 'is-active' : ''}`}
              >
                <span className="pack-selector-num">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="pack-selector-name">{pack.name}</span>
                <span className="pack-selector-type">{pack.typeLabel}</span>
              </button>
            </li>
          )
        })}
      </ol>

      <a
        href="#packs"
        className="group mt-3.5 inline-flex min-h-11 items-center gap-2 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-muted transition-colors duration-150 hover:text-rust"
      >
        All eleven packs
        <ArrowRightIcon className="size-3 transition-transform duration-150 group-hover:translate-x-1" />
      </a>
    </aside>
  )
}
