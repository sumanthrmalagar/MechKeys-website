# MechKeys website

Production marketing site for [MechKeys](https://github.com/sumanthrmalagar/MechKeys) — system-wide mechanical keyboard sounds for Windows and Linux.

The site is a single persuasive landing page built around an interactive 65% keyboard. Visitors hear the real pack library, switch packs, read the licensing paperwork, and download the app. It ships in a warm light theme and a warm dark theme.

## Chosen direction

**B — Listening Room.** Warm paper, ink and rust, Instrument Serif, Inter, IBM Plex Mono, real app screenshots, and a keyboard photographed as a physical object on a desk mat. The dark theme is the same room at night: warm charcoal, bone, cream keys, a brighter rust, and a deeper privacy block.

- [`DESIGN.md`](DESIGN.md) — the visual system, keyboard behavior, themes, accessibility rules, and things not to do.
- [`PRODUCT.md`](PRODUCT.md) — product truth, audience, jobs, constraints, open decisions.
- [`preview/`](preview/) — the three original HTML prototypes, kept as design history. Open `preview/index.html` to compare A, B, and C.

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
npm run build       # typecheck + production build into dist/
npm run preview     # serve the built site
```

## Themes

- The site opens in **light mode by default**. An inline script in `index.html` sets `data-theme` before paint, so the light page never flashes dark (or the reverse for a returning dark-mode visitor).
- The toggle lives in the desktop nav (moon/sun icon) and in the mobile menu's **Theme** row.
- A manual choice is stored in `localStorage` under `mechkeys-theme` and is honoured on the next visit. The site does not auto-follow the OS preference.
- All colors are theme tokens in `src/index.css`. `useTheme` also updates `color-scheme` and the browser `theme-color`.
- The dark theme keeps the cream keycaps, darkens the desk mat, case and privacy block, brightens the rust accent, and swaps the signal-path diagram for a dark variant. The app screenshots remain Paper screenshots and the site says so.
- Colors crossfade for 200ms on a toggle; `prefers-reduced-motion` skips the transition.

## Project structure

```
index.html                  # Vite shell, metadata, noscript
src/
  App.tsx                   # section composition
  main.tsx                  # fonts, CSS, React root
  index.css                 # theme tokens, keyboard, catalog, motion
  data/
    packs.ts                # all 11 packs, licenses, provenance
    keyboard.ts             # 62-key 65% layout + key codes
  audio/
    useSoundDemo.ts         # pack players, global typing, arm state
  theme/
    useTheme.ts             # OS-aware theme, persistence, transition
  components/
    Nav, Hero, SoundDemo, Keyboard, PackSelector, NowCard,
    Mechanism, PackLibrary, Catalog, Dossier, AppShowcase,
    Privacy, Download, Footer, ThemeToggle, icons, UI primitives
public/
  audio/<pack>/<Code>.mp3   # 682 files, 96 kbps mono
  images/                   # app screenshots, signal-path light + dark, brand mark
  favicon.png               # M Key small cut, 64 px
  apple-touch-icon.png      # M Key on paper, 180 px
  robots.txt
scripts/
  build-audio.py            # normalize the app packs for the prototypes
  build-preview-data.py     # prototype metadata
  build-web-audio.py        # WAVs -> public/audio MP3s
  build-diagram-dark.py     # Paper diagram -> dark diagram
  check-preview.py          # HTML/prototype integrity
  check-web-assets.py       # keyboard/pack/audio/image sync
preview/                    # design history: three static prototypes
```

## Audio demo

- The sound is the real pack library, normalized to one down-stroke sample per physical key and encoded to 96 kbps mono MP3. 11 packs × 62 keys = 682 files, 1.5 MB total.
- Only the active pack is preloaded. Selecting a pack rebuilds the player map and previews a `J` click. The active pack is remembered in `localStorage`.
- Letters and punctuation play while the visitor types anywhere. Space, Enter, Backspace and arrows are captured only after clicking the keyboard, so normal page navigation is not hijacked. Clicking outside the board releases it.
- To regenerate the normalized WAVs from the app repository:

  ```powershell
  python scripts\build-audio.py
  python scripts\build-preview-data.py
  ```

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

The source WAVs live in `preview/audio` and originate in the app repository at `D:\Projects\MechKeys-public\sounds\packs`.

## Content and provenance

- Pack names, creators, licenses, sources, and descriptions come from each pack's `pack.json`.
- Ten packs are MIT; AULA F75 Max is CC0-1.0.
- Screenshots and the signal-path diagram come from the app repository's `assets/` folder.
- Version references are `v1.7.1`. Update `Hero`, `Download`, and the meta copy when the app release changes.
- Keep the footer credits and the pack dossier links when editing. The audio is redistributed under the upstream MIT/CC0 terms.

Useful links:

- App source: <https://github.com/sumanthrmalagar/MechKeys>
- Releases: <https://github.com/sumanthrmalagar/MechKeys/releases>
- Pack notices: <https://github.com/sumanthrmalagar/MechKeys/blob/main/sounds/packs/THIRD_PARTY_NOTICES.md>
- Security policy: <https://github.com/sumanthrmalagar/MechKeys/blob/main/SECURITY.md>

## Deploy

The build is a static `dist/` folder. `base: './'` means it works at a root domain or a subpath. Deploy it to any static host; this repository has no GitHub Pages workflow.

### Vercel / Netlify

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`

No environment variables or server configuration are required.

## Credits

MechKeys is MIT. The demo audio is ten MIT packs and one CC0 pack. Audio by Shreyas, tplai, Chris Brodie, Ploszy, and SL4RZX. MechKeys is not affiliated with any keyboard or switch manufacturer.

The site was designed around the app's own Paper palette and screenshots, not a generic template.
