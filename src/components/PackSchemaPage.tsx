import type { ReactNode } from 'react'
import { repoUrl } from '../data/links'
import { contentLinks } from '../lib/contentLinks'
import { ArrowRightIcon } from './Icons'
import { ContentFooter, ContentHeader } from './ContentChrome'
import { Container } from './Container'
import { SectionLabel } from './SectionLabel'
import { buttonClass } from './buttons'

const schemaUrl = `${repoUrl}/blob/main/PACK_SCHEMA.md`

const contents = [
  { id: 'formats', label: 'Formats' },
  { id: 'manifest', label: 'Native manifest' },
  { id: 'fields', label: 'Fields' },
  { id: 'keys', label: 'Sound keys' },
  { id: 'create', label: 'Create a pack' },
  { id: 'inference', label: 'File inference' },
  { id: 'conversion', label: 'Conversion and cache' },
  { id: 'verification', label: 'Verification' },
]

const fields = [
  ['schema', 'No', 'Manifest version. 1 is current; a newer value is rejected with a clear warning.'],
  ['id', 'No', 'Stable id; defaults to the folder name. Only a-z, 0-9, _ and -, max 64 chars.'],
  ['name', 'No', 'Display name; defaults to the folder name.'],
  ['brand', 'No', 'Tray submenu and Pack Manager grouping.'],
  ['switch, type, description', 'No', 'Informational metadata shown in the Pack Manager and on the site.'],
  ['author, copyright', 'No', 'Creator and copyright line.'],
  ['license, license_url', 'No', 'License name and link. Unknown licenses produce an import warning.'],
  ['source', 'No', 'Original download or source URL.'],
  ['attribution', 'No', 'Overrides the generated attribution note.'],
  ['version', 'No', 'Pack version string; default 1.0.0.'],
  ['normalize', 'No', 'pack (one gain, default), loudness (gated RMS), peak (per sample), or none.'],
  ['gain', 'No', 'Extra multiplier, 0.0–4.0, applied after loudness matching.'],
  ['pitch_variation', 'No', 'Per-pack pitch drift override, 0.0–0.15. Omit to use the global setting.'],
  ['verified', 'No', 'Only bundled packs reviewed by MechKeys can be marked verified. Imported packs cannot self-verify.'],
  ['provenance, verification_note', 'No', 'Human-readable explanation of what was verified and what remains unverified.'],
  ['license_evidence, audit_date', 'No', 'Audit trail for bundled packs: source/license evidence and the date checked.'],
  ['sounds', 'No', 'Map of W3C key names or categories to { "down": [...], "up": [...] }. If omitted, filenames are inferred.'],
]

function DocSection({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="mt-12 scroll-mt-8 border-t border-line pt-8 first:mt-0 first:border-t-0 first:pt-0"
    >
      <h2
        id={`${id}-heading`}
        className="text-balance font-serif text-[clamp(2rem,3.6vw,2.75rem)] font-normal leading-[1.02] tracking-[-0.02em]"
      >
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  )
}

function CodeBlock({ children }: { children: ReactNode }) {
  return (
    <pre
      className="mt-3 overflow-x-auto border border-line bg-card p-4 font-mono text-[11.5px] leading-[1.7] text-ink sm:p-5"
      tabIndex={0}
    >
      <code>{children}</code>
    </pre>
  )
}

const manifestExample = `{
  "schema": 1,
  "id": "my-pack",
  "name": "My Pack",
  "brand": "Imported",
  "switch": "MX Blue",
  "type": "clicky",
  "description": "Short description",
  "author": "Your name",
  "license": "MIT",
  "license_url": "https://opensource.org/license/mit",
  "source": "https://example.com/my-pack",
  "version": "1.0.0",
  "normalize": "pack",
  "gain": 1.0,
  "pitch_variation": 0.03,
  "sounds": {
    "KeyA": {"down": ["audio/a1.wav", "audio/a2.wav"], "up": []},
    "space": {"down": ["audio/space.wav"], "up": ["audio/space-up.wav"]},
    "regular": {"down": ["audio/1.wav", "audio/2.wav"], "up": []}
  }
}`

export function PackSchemaPage() {
  const links = contentLinks('pack-schema')

  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2.5 focus:text-[13px] focus:font-medium focus:text-paper"
        href="#schema-content"
      >
        Skip to content
      </a>

      <ContentHeader section="pack-schema" />

      <main id="schema-content">
        <section className="border-b border-line py-[clamp(56px,7vw,90px)]">
          <Container>
            <nav
              aria-label="Breadcrumb"
              className="font-mono text-[9.5px] uppercase tracking-[0.09em] text-faint"
            >
              <a className="transition-colors hover:text-rust" href={links.home}>
                Home
              </a>
              <span aria-hidden="true"> / </span>
              <span className="text-muted">Pack schema</span>
            </nav>

            <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end lg:gap-20">
              <div>
                <SectionLabel flush>Docs · Packs</SectionLabel>
                <h1 className="mt-4 max-w-[13ch] text-balance font-serif text-[clamp(2.875rem,7vw,5.25rem)] font-normal leading-[0.94] tracking-[-0.03em]">
                  A pack is
                  <br />
                  <em className="italic text-rust">a folder and a manifest.</em>
                </h1>
                <p className="mt-5 max-w-[58ch] text-[14px] leading-[1.72] text-muted text-pretty">
                  MechKeys reads native packs, thock-style packs, and community
                  V2/V1 imports. This page is the short reference; the complete
                  schema lives in the repository.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a className={buttonClass('ink', 'md')} href="#manifest">
                    Read the manifest
                  </a>
                  <a
                    className="text-link"
                    href={schemaUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Full schema on GitHub ↗
                  </a>
                </div>
              </div>

              <dl className="grid grid-cols-1 gap-x-5 gap-y-4 border-t border-line-strong pt-4 sm:grid-cols-2">
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Native
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    pack.json
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Imports
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    V2 / V1 config.json
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Fallback
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    Filename inference
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Audio
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    WAV; compressed on import
                  </dd>
                </div>
              </dl>
            </div>
          </Container>
        </section>

        <div className="py-[clamp(52px,7vw,86px)]">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-16">
              <aside className="lg:sticky lg:top-6 lg:self-start">
                <nav
                  aria-label="On this page"
                  className="border-t border-line-strong pt-3"
                >
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-faint">
                    On this page
                  </p>
                  <ol className="mt-3 flex flex-wrap gap-x-4 gap-y-2 lg:flex-col lg:gap-2">
                    {contents.map((item) => (
                      <li key={item.id}>
                        <a
                          className="text-[12.5px] leading-[1.4] text-muted transition-colors hover:text-rust"
                          href={`#${item.id}`}
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </aside>

              <article className="min-w-0 max-w-[74ch]">
                <DocSection id="formats" title="Formats">
                  <p className="text-[14px] leading-[1.75] text-muted">
                    A pack is a folder. Bundled packs live in{' '}
                    <code className="font-mono text-[12px] text-ink">
                      sounds/packs/
                    </code>
                    ; user packs live in the MechKeys data directory. Release
                    artifacts include only the IDs listed in{' '}
                    <code className="font-mono text-[12px] text-ink">
                      sounds/RELEASE_PACKS.txt
                    </code>
                    .
                  </p>
                  <ul className="mt-4 grid gap-2.5 text-[14px] leading-[1.7] text-muted">
                    <li>
                      <strong className="font-medium text-ink">Native:</strong>{' '}
                      <code className="font-mono text-[12px] text-ink">
                        pack.json
                      </code>{' '}
                      with explicit sound mappings.
                    </li>
                    <li>
                      <strong className="font-medium text-ink">
                        Thock-style:
                      </strong>{' '}
                      <code className="font-mono text-[12px] text-ink">
                        config.json
                      </code>{' '}
                      with a <code className="font-mono text-[12px] text-ink">sounds</code>{' '}
                      map.
                    </li>
                    <li>
                      <strong className="font-medium text-ink">
                        Community:
                      </strong>{' '}
                      Mechvibes V2/V1{' '}
                      <code className="font-mono text-[12px] text-ink">
                        config.json
                      </code>{' '}
                      imports, converted on import or first scan.
                    </li>
                    <li>
                      <strong className="font-medium text-ink">
                        Inferred:
                      </strong>{' '}
                      a folder of files named after keys or categories still
                      works without a manifest.
                    </li>
                  </ul>
                </DocSection>

                <DocSection id="manifest" title="Native manifest">
                  <p className="text-[14px] leading-[1.75] text-muted">
                    The native manifest is a single JSON object. Every field is
                    optional; the folder name is the fallback for
                    <code className="mx-1 font-mono text-[12px] text-ink">
                      id
                    </code>
                    and
                    <code className="mx-1 font-mono text-[12px] text-ink">
                      name
                    </code>
                    .
                  </p>
                  <CodeBlock>{manifestExample}</CodeBlock>
                </DocSection>

                <DocSection id="fields" title="Fields">
                  <div className="mt-3 overflow-x-auto border border-line">
                    <table className="w-full min-w-[680px] border-collapse text-left">
                      <thead>
                        <tr className="border-b border-line-strong bg-paper-deep font-mono text-[9.5px] uppercase tracking-[0.08em] text-faint">
                          <th className="px-3 py-2.5 font-normal">Field</th>
                          <th className="px-3 py-2.5 font-normal">Required</th>
                          <th className="px-3 py-2.5 font-normal">Meaning</th>
                        </tr>
                      </thead>
                      <tbody>
                        {fields.map(([field, required, meaning]) => (
                          <tr
                            className="border-b border-line text-[12.5px] leading-[1.6] text-muted last:border-b-0"
                            key={field}
                          >
                            <td className="whitespace-nowrap px-3 py-3 font-mono text-[11px] text-ink">
                              {field}
                            </td>
                            <td className="px-3 py-3">{required}</td>
                            <td className="px-3 py-3">{meaning}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-3 font-mono text-[9.5px] leading-[1.7] tracking-[0.04em] text-faint">
                    Relative audio paths only. Absolute paths, .. traversal,
                    drive prefixes, and unsupported extensions are rejected.
                  </p>
                </DocSection>

                <DocSection id="keys" title="Sound keys">
                  <p className="text-[14px] leading-[1.75] text-muted">
                    The{' '}
                    <code className="font-mono text-[12px] text-ink">sounds</code>{' '}
                    map accepts W3C key names, category names, and opt-in mouse
                    events. Missing samples fall back to the category or the
                    regular pool.
                  </p>
                  <dl className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                    <div className="border-t border-line pt-3">
                      <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                        W3C names
                      </dt>
                      <dd className="mt-1 text-[12.5px] leading-[1.7] text-muted">
                        KeyA–KeyZ, Digit0–Digit9, Space, Enter, Backspace, Tab,
                        Delete, Escape, ShiftLeft, ControlLeft, AltLeft,
                        MetaLeft, arrows, Home/End/PageUp/PageDown, Insert,
                        F1–F24, PrintScreen, Pause, ContextMenu, numpad, media,
                        and browser keys.
                      </dd>
                    </div>
                    <div className="border-t border-line pt-3">
                      <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                        Categories
                      </dt>
                      <dd className="mt-1 text-[12.5px] leading-[1.7] text-muted">
                        regular, space, enter, backspace, tab, delete, shift,
                        ctrl, alt, win, esc, arrow, nav, lock, function,
                        print_screen, pause, menu, media, numpad, default.
                      </dd>
                    </div>
                    <div className="border-t border-line pt-3">
                      <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                        Mouse (opt-in)
                      </dt>
                      <dd className="mt-1 text-[12.5px] leading-[1.7] text-muted">
                        mouse_left, mouse_right, mouse_middle, mouse_side,
                        mouse_wheel_up, mouse_wheel_down.
                      </dd>
                    </div>
                  </dl>
                </DocSection>

                <DocSection id="create" title="Create a pack">
                  <p className="text-[14px] leading-[1.75] text-muted">
                    Scaffold the folder and manifest from the CLI, then add
                    audio files. Pack Manager also has a{' '}
                    <strong className="font-medium text-ink">New pack…</strong>{' '}
                    button for the user packs directory.
                  </p>
                  <CodeBlock>{`mechkeys --create-pack D:\\Packs\\my-pack --name "My Pack" --author "You" --license CC0-1.0
mechkeys --validate-pack D:\\Packs\\my-pack`}</CodeBlock>
                  <p className="mt-3 text-[13px] leading-[1.7] text-muted">
                    <code className="font-mono text-[12px] text-ink">
                      --create-pack
                    </code>{' '}
                    writes a manifest, a README with the accepted file names,
                    and a placeholder note. It never marks the pack verified.
                  </p>
                </DocSection>

                <DocSection id="inference" title="File-based inference">
                  <p className="text-[14px] leading-[1.75] text-muted">
                    A folder without a manifest is still usable when it contains
                    audio named after keys or categories, such as{' '}
                    <code className="font-mono text-[12px] text-ink">KeyA.wav</code>,{' '}
                    <code className="font-mono text-[12px] text-ink">Space.ogg</code>,{' '}
                    <code className="font-mono text-[12px] text-ink">regular1.wav</code>, or{' '}
                    <code className="font-mono text-[12px] text-ink">1.wav</code>.
                    The importer infers a regular pool plus category fallbacks.
                  </p>
                </DocSection>

                <DocSection id="conversion" title="Conversion and cache">
                  <ul className="grid gap-2.5 text-[14px] leading-[1.7] text-muted">
                    <li>
                      Community V2 definitions and timing slices are converted to
                      WAV at import or first scan. Converted copies are cached
                      under{' '}
                      <code className="font-mono text-[12px] text-ink">
                        &lt;data&gt;/converted/
                      </code>
                      ; the source folder is never modified.
                    </li>
                    <li>
                      Community V1 uses best-effort conversion of legacy{' '}
                      <code className="font-mono text-[12px] text-ink">defines</code>{' '}
                      and{' '}
                      <code className="font-mono text-[12px] text-ink">sound</code>{' '}
                      entries.
                    </li>
                    <li>
                      FLAC, OGG, Opus, and MP3 are converted to 16-bit WAV on
                      import; runtime still accepts compressed files that appear
                      later.
                    </li>
                    <li>
                      Pack scans are cached in{' '}
                      <code className="font-mono text-[12px] text-ink">
                        pack-scan-cache.json
                      </code>
                      . Rename or edit a manifest to invalidate the entry, or use
                      Reload sound packs.
                    </li>
                  </ul>
                </DocSection>

                <DocSection id="verification" title="Verification">
                  <p className="text-[14px] leading-[1.75] text-muted">
                    <code className="font-mono text-[12px] text-ink">verified</code>{' '}
                    is a MechKeys-side decision, not a pack declaration.
                    User-imported packs are always labeled UNOFFICIAL /
                    UNVERIFIED, and Pack Manager never auto-marks an import as
                    verified.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                    <a
                      className="text-link"
                      href={schemaUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Full schema on GitHub ↗
                    </a>
                    <a className="text-link" href={links.audio}>
                      Audio licenses
                      <ArrowRightIcon className="size-3.5" />
                    </a>
                  </div>
                </DocSection>
              </article>
            </div>
          </Container>
        </div>
      </main>

      <ContentFooter section="pack-schema" />
    </>
  )
}
