import { useCallback, useEffect, useRef, useState } from 'react'
import { asset } from '../lib/asset'
import { Container } from './Container'
import { SectionLabel } from './SectionLabel'

type Screenshot = {
  id: string
  src: string
  alt: string
  width: number
  height: number
  title: string
  note: string
  caption: string
}

const screenshots: Screenshot[] = [
  {
    id: 'sound-pack',
    src: 'images/settings-sound-pack.png',
    alt: 'MechKeys Settings, Sound pack tab, showing the Cherry MX Blue creator, MIT license, source, and verified status.',
    width: 1000,
    height: 840,
    title: 'Sound pack',
    note: 'Creator · license · source',
    caption: 'The Sound pack tab.',
  },
  {
    id: 'pack-manager',
    src: 'images/pack-manager.png',
    alt: 'MechKeys Pack Manager listing eleven packs with Cherry MX Blue selected and its license and provenance shown.',
    width: 1100,
    height: 900,
    title: 'Pack Manager',
    note: 'Search · preview · import',
    caption: 'The Pack Manager.',
  },
  {
    id: 'categories',
    src: 'images/categories.png',
    alt: 'MechKeys Settings, Categories tab, listing nine key groups with gain sliders.',
    width: 1000,
    height: 840,
    title: 'Categories',
    note: 'Nine groups · gain',
    caption: 'The Categories tab.',
  },
  {
    id: 'automation',
    src: 'images/automation.png',
    alt: 'MechKeys Settings, Automation tab, with per-app auto-mute, microphone mute, and opt-in mouse click sounds.',
    width: 1000,
    height: 840,
    title: 'Automation',
    note: 'Per-app mute · mic · mouse',
    caption: 'The Automation tab.',
  },
]

const ticks = [
  {
    title: 'Every control in one place.',
    body: 'Sound, categories, automation, audio, health. Hotkey conflict hints and a live log tail sit in the same window.',
  },
  {
    title: 'Profiles that travel.',
    body: 'Save a pack, volume, pitch, and key-up setup; apply it from the tray or the command line.',
  },
  {
    title: 'The license, visible.',
    body: 'The Sound pack tab shows the creator, source, copyright, and a verified or unverified badge.',
  },
]

export function AppShowcase() {
  const [activeId, setActiveId] = useState(screenshots[0].id)
  const previewRef = useRef<HTMLDivElement>(null)
  const scrollOnChangeRef = useRef(false)

  const active =
    screenshots.find((screenshot) => screenshot.id === activeId) ??
    screenshots[0]

  const scrollPreview = useCallback(() => {
    const node = previewRef.current
    if (!node) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    node.scrollIntoView({
      behavior: reduce ? 'auto' : 'smooth',
      block: 'nearest',
    })
  }, [])

  useEffect(() => {
    if (!scrollOnChangeRef.current) return
    scrollOnChangeRef.current = false
    scrollPreview()
  }, [activeId, scrollPreview])

  function selectShot(id: string, fromPointer: boolean) {
    if (id === activeId) {
      if (fromPointer) scrollPreview()
      return
    }

    scrollOnChangeRef.current = fromPointer
    setActiveId(id)
  }

  return (
    <section
      id="app"
      aria-labelledby="app-heading"
      className="border-t border-line py-[clamp(78px,9vw,126px)]"
    >
      <Container>
        <div className="grid gap-9 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-center lg:gap-20">
          <div>
            <h2
              id="app-heading"
              className="text-balance font-serif text-[clamp(2.5rem,5.4vw,3.75rem)] font-normal leading-[0.98] tracking-[-0.02em]"
            >
              A settings window,
              <br />
              <em className="italic text-rust">not a control panel.</em>
            </h2>
            <SectionLabel number="03">The app</SectionLabel>
            <p className="mt-5 max-w-[42ch] text-[13.5px] leading-[1.68] text-muted text-pretty">
              One scrollable page, one Save button. The window follows your OS
              light or dark theme, scales for high DPI, and keeps the license
              next to the sound.
            </p>

            <ul className="mt-6 flex flex-col gap-3.5">
              {ticks.map((tick) => (
                <li
                  className="grid grid-cols-[12px_minmax(0,1fr)] items-start gap-2.5 text-[12.5px] leading-[1.55] text-muted"
                  key={tick.title}
                >
                  <span
                    className="mt-[7px] size-[5px] rounded-full bg-rust"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-medium text-ink">
                      {tick.title}
                    </strong>{' '}
                    {tick.body}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-4 max-w-[42ch] font-mono text-[9.5px] uppercase leading-[1.7] tracking-[0.05em] text-faint">
              Screenshots use the Paper preview palette; the app follows your
              OS light or dark theme.
            </p>
          </div>

          <figure className="min-w-0">
            <div
              ref={previewRef}
              id="app-preview"
              className="border border-line-strong bg-paper p-2 print-shadow-lg"
            >
              <img
                src={asset(active.src)}
                alt={active.alt}
                width={active.width}
                height={active.height}
                loading="lazy"
                decoding="async"
                className="w-full border border-line"
              />
            </div>
            <figcaption className="mt-3 flex flex-col gap-1 font-mono text-[10px] tracking-[0.05em] text-faint sm:flex-row sm:items-center sm:justify-between sm:gap-5">
              <span aria-live="polite">{active.caption}</span>
              <span>The real app, not a mockup</span>
            </figcaption>
          </figure>
        </div>

        <div
          role="group"
          aria-label="App screenshots"
          className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4"
        >
          {screenshots.map((screenshot) => {
            const selected = screenshot.id === activeId

            return (
              <button
                key={screenshot.id}
                type="button"
                aria-pressed={selected}
                aria-controls="app-preview"
                aria-label={`Preview ${screenshot.title}`}
                onClick={(event) => selectShot(screenshot.id, event.detail > 0)}
                className="group block min-w-[260px] snap-start text-left sm:min-w-0"
              >
                <span
                  className={`block border bg-paper p-1.5 transition-colors duration-150 ${
                    selected
                      ? 'border-rust'
                      : 'border-line-strong group-hover:border-ink'
                  }`}
                >
                  <img
                    src={asset(screenshot.src)}
                    alt=""
                    width={screenshot.width}
                    height={screenshot.height}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full border border-line object-cover object-top"
                  />
                </span>
                <span className="mt-2 flex items-center justify-between gap-3">
                  <span>
                    <span className="block font-serif text-[16px] leading-none">
                      {screenshot.title}
                    </span>
                    <span className="mt-1 block font-mono text-[9.5px] uppercase tracking-[0.08em] text-faint">
                      {screenshot.note}
                    </span>
                  </span>
                  <span
                    className={`font-mono text-[9.5px] uppercase tracking-[0.08em] ${
                      selected ? 'text-rust' : 'invisible'
                    }`}
                    aria-hidden="true"
                  >
                    Viewing
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
