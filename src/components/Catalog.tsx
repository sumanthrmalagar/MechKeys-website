import type { SoundPack } from '../data/packs'

export function Catalog({
  packs,
  activeId,
  onSelect,
  onPrefetch,
}: {
  packs: SoundPack[]
  activeId: string
  onSelect: (id: string) => void
  onPrefetch: (id: string) => void
}) {
  return (
    <div role="group" aria-label="All sound packs">
      <div className="catalog">
        <div className="catalog-head" aria-hidden="true">
          <span>No.</span>
          <span>Pack</span>
          <span>Samples</span>
          <span>License</span>
        </div>

        {packs.map((pack, index) => {
          const active = pack.id === activeId
          return (
            <button
              className={`catalog-row ${active ? 'is-active' : ''}`}
              type="button"
              key={pack.id}
              aria-pressed={active}
              onClick={() => onSelect(pack.id)}
              onPointerEnter={() => onPrefetch(pack.id)}
              onFocus={() => onPrefetch(pack.id)}
            >
              <span className="catalog-num">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="min-w-0">
                <span className="catalog-name">{pack.name}</span>
                <span className="catalog-brand">
                  {pack.brand} · {pack.switchName}
                </span>
              </span>
              <span className="catalog-samples">{pack.samples}</span>
              <span className="catalog-license">{pack.license}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
