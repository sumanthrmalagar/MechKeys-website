import type { SoundPack } from '../data/packs'
import { packs } from '../data/packs'
import { ArrowRightIcon } from './Icons'
import { Catalog } from './Catalog'
import { Container } from './Container'
import { Dossier } from './Dossier'
import { SectionLabel } from './SectionLabel'

export function PackLibrary({
  activePack,
  onSelect,
  onAudition,
  onPrefetch,
}: {
  activePack: SoundPack
  onSelect: (id: string) => void
  onAudition: () => void
  onPrefetch: (id: string) => void
}) {
  return (
    <section
      id="packs"
      aria-labelledby="packs-heading"
      className="border-t border-line py-[clamp(78px,9vw,126px)]"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-20">
          <div>
            <h2
              id="packs-heading"
              className="text-balance font-serif text-[clamp(2.5rem,5.4vw,4.125rem)] font-normal leading-[0.98] tracking-[-0.02em]"
            >
              Eleven packs.
              <br />
              <em className="italic text-rust">Each with its paperwork.</em>
            </h2>
            <SectionLabel number="02">The library</SectionLabel>
          </div>
          <p className="max-w-[44ch] text-[13.5px] leading-[1.68] text-muted text-pretty">
            Cherry MX Blue ships as the default. Cherry, Gateron, Topre, IBM,
            Alps, Kailh, NovelKeys, GravaStar, and AULA are all represented.
            Every pack carries its creator, source, and license document. Click
            any row to hear it on the board above.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(300px,0.6fr)] lg:gap-16 lg:items-start">
          <Catalog
            packs={packs}
            activeId={activePack.id}
            onSelect={onSelect}
            onPrefetch={onPrefetch}
          />
          <div className="lg:sticky lg:top-6">
            <Dossier
              pack={activePack}
              pageHref={`./packs/${activePack.id}.html`}
              onAudition={onAudition}
            />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line-strong pt-4">
          <p className="max-w-[60ch] font-mono text-[9.5px] uppercase leading-[1.7] tracking-[0.06em] text-faint">
            Every pack has a page: full board, creator, license, and source.
          </p>
          <a className="text-link" href="./packs/">
            Browse the full library
            <ArrowRightIcon className="size-3.5" />
          </a>
        </div>
      </Container>
    </section>
  )
}
