# MechKeys website

Production marketing site for [MechKeys](https://github.com/sumanthrmalagar/MechKeys) — system-wide mechanical keyboard sounds for Windows and Linux.

The site is a persuasive landing page built around an interactive 65% keyboard, plus a pack library, individual pack pages, a privacy page, and a separate installation guide. Visitors hear the real pack library, switch packs, read the licensing paperwork, and download the app. It ships in a warm light theme and a warm dark theme.

## Stack

Current stable versions, installed at scaffold time:

- React 19.3 + React DOM 19.3
- TypeScript 7
- Vite 8
- Tailwind CSS 4.3 via `@tailwindcss/vite`
- Self-hosted fonts through `@fontsource`: Instrument Serif, Inter Variable, IBM Plex Mono

No backend, no analytics, no tracking. The build is static and portable (`base: './'`).

## Run it

```powershell
npm install
npm run dev
```

Open the printed local URL. The keyboard audio is local; the first pack preloads in the background.

```powershell
npm run typecheck   # tsc --noEmit
npm run build       # typecheck + prerendered production build into dist/
npm run preview     # serve the built site
npm run brand       # regenerate the share image, icons, and manifest
```

`npm run build` renders every page to static HTML with `react-dom/server`, injects the markup into the HTML shells, and hydrates only the pages that need client state. The landing page, pack library, and pack detail pages hydrate React; the guide, privacy, releases, security, license, audio notices, software notices, and pack-schema pages are complete static HTML with no client JavaScript. The pack detail pages are generated from the shared `packs/pack.html` template so their titles, descriptions, and JSON-LD stay in sync with `src/data/packs.ts`. The prerender pass also gives no-JS visitors and link crawlers the real content.

During `npm run dev`, pack pages are served from the same template: `/packs/pack.html?pack=cherry-mx-blue` previews one pack, while `/packs/cherry-mx-blue.html` is answered by the dev fallback plugin in `vite.config.ts`.

## Pages

- `/` — the landing page: the keyboard demo, pack library, mechanism, app screenshots, privacy, download, and the Installation Guide callout.
- `/packs/` — the full pack library: filters by switch type, a short real-audio sample per pack, and the provenance summary.
- `/packs/<pack-id>.html` — one prerendered page per pack, with the 65% board locked to that pack, the creator/license/source dossier, install steps, and related packs.
- `/privacy.html` — the expanded privacy and security page: what the hook sees, what is never stored, what the logs contain, per-app matching, network behavior, verification links, and the commitments table.
- `/security.html` — the security policy: private vulnerability reporting, supported versions, release signing, scope, and disclosure.
- `/releases.html` — the current release: Windows and Linux artifacts, checksums, signing status, the public certificate, and platform requirements.
- `/license.html` — the MIT license text and the scope of the site, app, audio, and font licenses.
- `/licenses/audio.html` — creator, copyright, license, source, and MIT/CC0 texts for all eleven sound packs.
- `/licenses/software.html` — the third-party component index for the app: versions, licenses, LGPL source links, and attribution.
- `/docs/pack-schema.html` — the pack authoring reference: native manifest, fields, sound keys, imports, validation, conversion, and verification.
- `/installation-guide.html` — a prerendered Read page with requirements, build selection, checksum verification, Windows and Linux installs, first-run/audio setup, pack import, troubleshooting, and uninstall. It is linked from the homepage guide section and the footer.

## Themes

- The site always opens in **light mode**. `data-theme="light"` is set on `<html>`, so the first paint is light for every visitor regardless of OS preference or earlier visits. The toggle is part of the hydrated landing page; the content and pack pages stay in the light listening room.
- On the landing page, the toggle lives in the desktop nav (moon/sun icon) and in the mobile menu's **Theme** row. It switches to dark for the current visit only.
- Theme choices are not persisted; reloading always returns to light. The site does not auto-follow the OS preference.
- All colors are theme tokens in `src/index.css`. `useTheme` also updates `color-scheme` and the browser `theme-color`.
- The dark theme keeps the cream keycaps, darkens the desk mat, case and privacy block, brightens the rust accent, and swaps the signal-path diagram for a dark variant. The app screenshots remain Paper screenshots and the site says so.
- Colors crossfade for 200ms on a toggle; `prefers-reduced-motion` skips the transition.

## Welcome screen

- Every full page load opens on a paper title card: one cream `M` keycap, the serif wordmark, **Every key, in its own voice.**, a mono “Warming the desk” status, and a thin scanning rust rule.
- It waits for the reading fonts and hydration, holds for at least 900ms, then shows “Ready” as the keycap presses and the paper lifts. A hard 1.6s font timeout prevents a slow request from trapping anyone.
- Any pointer press or key skips the card. It is rendered in the prerendered HTML so there is no flash of the page underneath, and a `<noscript>` rule removes it when scripts are unavailable. It does not wait for the audio pack decode.
- Reduced motion hides the scanning rule and replaces the lift with an immediate fade.

## Project structure

```
index.html                  # landing page shell, metadata, prerender target
installation-guide.html     # installation guide shell and metadata
privacy.html                # privacy and security shell
security.html               # security policy shell
releases.html               # release page shell
license.html                # license page shell
packs/
  index.html                # pack library shell
  pack.html                 # shared pack-page template (copied per pack at build)
licenses/
  audio.html                # audio license page shell
  software.html             # software notices page shell
docs/
  pack-schema.html          # pack schema page shell
src/
  App.tsx                   # landing-page composition
  main.tsx                  # landing-page hydration
  packs.tsx                 # pack library hydration
  pack-page.tsx             # pack detail hydration; reads the pack id from the URL
  entry-server.tsx          # SSR entry for every page
  dev-content.tsx           # dev-only entry for the static content pages
  styles.css                # shared CSS entry: fonts, tokens, Tailwind
  index.css                 # theme tokens, keyboard, catalog, motion
  data/
    packs.ts                # all 11 packs, licenses, provenance
    keyboard.ts             # 62-key 65% layout + key codes
    links.ts                # release, checksum, signing, and manual URLs
  audio/
    useSoundDemo.ts         # Web Audio buffers, global typing, arm state
  lib/
    asset.ts                # per-page relative asset prefix
    contentLinks.ts         # relative links for the content pages
  theme/
    useTheme.ts             # session theme state, transition
  components/
    Nav, Hero, SoundDemo, Keyboard, PackSelector, NowCard,
    Welcome, Mechanism, PackLibrary, Catalog, Dossier, AppShowcase,
    Privacy, Download, GuideCallout, InstallationGuide,
    Footer, ThemeToggle, icons, UI primitives,
    Board, ContentChrome, PacksIndex, PackPage, PackSampleButton,
    PrivacyPage, SecurityPage, ReleasesPage, LicensePage,
    AudioLicensesPage, SoftwareNoticesPage, PackSchemaPage
public/
  audio/<pack>/<Code>.mp3   # 682 files, 96 kbps mono
  images/                   # app screenshots, signal-path light + dark, brand mark
  og-image.png              # 1200x630 share card
  favicon.svg / .ico / -32  # browser icon set
  icon-192.png, icon-512.png
  manifest.webmanifest
  404.html
  LICENSE.txt
  robots.txt
scripts/
  prerender.mjs             # inject SSR markup + generate pack pages and JSON-LD
  build-brand-assets.mjs    # share card, icons, ICO, manifest
  build-web-audio.py        # WAVs -> public/audio MP3s
  build-diagram-dark.py     # Paper diagram -> dark diagram
  check-web-assets.py       # keyboard/pack/audio/image sync
```

## Audio demo

- The sound is the real pack library, normalized to one down-stroke sample per physical key and encoded to 96 kbps mono MP3. 11 packs × 62 keys = 682 files, 1.5 MB total.
- Playback uses the Web Audio API: each pack is fetched once, decoded into per-key `AudioBuffer`s, and played through `AudioBufferSourceNode`s with a 48-voice cap. After idle, only a starter set of common keys warms up; the full pack loads when the demo scrolls near the viewport or when the board or a pack row is hovered/focused. Home-row keys decode first.
- Pack pages call the same hook with a fixed pack id, so the homepage keeps its stored pack selection while each detail page stays locked to its own pack.
- Decoded packs are cached (four at a time). Selecting a pack keeps the previous pack playable until the new one finishes decoding, then previews a `J` click. Save-Data connections skip speculative preloading; an explicit press or pack selection still loads that pack. The active pack is remembered in `localStorage`.
- Letters and punctuation play while the visitor types anywhere. Space, Enter, Backspace and arrows are captured only after clicking or tabbing to the board, so normal page navigation is not hijacked. Clicking outside the board or pressing Escape releases it.
- To regenerate the production MP3s (requires `ffmpeg` on PATH):

  ```powershell
  python scripts\build-web-audio.py
  ```

- To regenerate the dark signal-path diagram from the app's Paper diagram:

  ```powershell
  python scripts\build-diagram-dark.py
  ```

- Verify the data, audio, and screenshots stay in sync:

  ```powershell
  python scripts\check-web-assets.py
  ```

The source WAVs originate in the app repository's `sounds/packs` folder.

## Content and provenance

- Pack names, creators, licenses, sources, and descriptions come from each pack's `pack.json`.
- Ten packs are MIT; AULA F75 Max is CC0-1.0. The audio license page is generated from `src/data/packs.ts`; the complete audit and notices stay in the app repository.
- Screenshots and the signal-path diagram come from the app repository's `assets/` folder.
- The security page mirrors the app's `SECURITY.md`; keep the reporting path, supported version, and signing disclosure in sync with that file.
- The pack schema page mirrors `PACK_SCHEMA.md`; the software notices page indexes `THIRD_PARTY_NOTICES.md`. Keep both in sync when the app format or dependencies change.
- Version references are `v1.8.0`. Update `src/data/links.ts`, the release and security page metadata, `Download`'s checksum filename, `Hero`, and the JSON-LD when the app release changes.
- Keep the footer credits and the pack dossier links when editing. The audio is redistributed under the upstream MIT/CC0 terms.

Useful links:

- App source: <https://github.com/sumanthrmalagar/MechKeys>
- Releases: <https://github.com/sumanthrmalagar/MechKeys/releases>
- Pack notices: <https://github.com/sumanthrmalagar/MechKeys/blob/main/sounds/packs/THIRD_PARTY_NOTICES.md>
- Security policy: <https://github.com/sumanthrmalagar/MechKeys/blob/main/SECURITY.md>

## Deploy

The build is a static `dist/` folder. `base: './'` means it works at a root domain or a subpath. Deploy it to any static host; this repository has no GitHub Pages workflow. `npm run build` prerenders the page, and `public/404.html` is picked up by hosts that support a custom not-found page.

The release page links directly to GitHub release assets. The app repository (`sumanthrmalagar/MechKeys`) must be public for those downloads and for the Issues, README, Pack schema, and Software notices links to work.

Pack pages sit one directory below the site root. Their entries call `setAssetBase('../')` so audio and images resolve correctly at both a domain root and a project subpath; keep that prefix in sync if you add another nested page.

Once a host is chosen, add the production URL as `canonical` and `og:url` in `index.html`. No canonical is emitted until the domain exists.

### Vercel / Netlify

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`

No environment variables or server configuration are required.

## License

The website source is MIT; see [`LICENSE`](LICENSE). The audio packs keep their upstream licenses: ten MIT packs and AULA F75 Max under CC0-1.0, listed in each pack dossier and the project notices.

## Credits

MechKeys is MIT. The demo audio is ten MIT packs and one CC0 pack. Audio by Shreyas, tplai, Chris Brodie, Ploszy, and SL4RZX. MechKeys is not affiliated with any keyboard or switch manufacturer.

The site was designed around the app's own Paper palette and screenshots, not a generic template.
