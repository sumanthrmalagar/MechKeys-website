# MechKeys website

Production marketing site for [MechKeys](https://github.com/sumanthrmalagar/MechKeys) — system-wide mechanical keyboard sounds for Windows and Linux.

The site is a single persuasive landing page built around an interactive 65% keyboard. Visitors hear the real pack library, switch packs, read the licensing paperwork, and download the app. It ships in a warm light theme and a warm dark theme.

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

`npm run build` renders the page to static HTML with `react-dom/server`, injects it into `dist/index.html`, then hydrates it in the browser. The prerender pass also gives no-JS visitors and link crawlers the real content.

## Themes

- The site opens in **light mode by default**. An inline script in `index.html` sets `data-theme` before paint, so the light page never flashes dark (or the reverse for a returning dark-mode visitor).
- The toggle lives in the desktop nav (moon/sun icon) and in the mobile menu's **Theme** row.
- A manual choice is stored in `localStorage` under `mechkeys-theme` and is honoured on the next visit. The site does not auto-follow the OS preference.
- All colors are theme tokens in `src/index.css`. `useTheme` also updates `color-scheme` and the browser `theme-color`.
- The dark theme keeps the cream keycaps, darkens the desk mat, case and privacy block, brightens the rust accent, and swaps the signal-path diagram for a dark variant. The app screenshots remain Paper screenshots and the site says so.
- Colors crossfade for 200ms on a toggle; `prefers-reduced-motion` skips the transition.

## Project structure

```
index.html                  # Vite shell, metadata, prerender target
src/
  App.tsx                   # section composition
  main.tsx                  # fonts, CSS, hydration
  entry-server.tsx          # prerender entry
  index.css                 # theme tokens, keyboard, catalog, motion
  data/
    packs.ts                # all 11 packs, licenses, provenance
    keyboard.ts             # 62-key 65% layout + key codes
  audio/
    useSoundDemo.ts         # pack players, global typing, arm state
  theme/
    useTheme.ts             # theme persistence, pre-paint adoption, transition
  components/
    Nav, Hero, SoundDemo, Keyboard, PackSelector, NowCard,
    Mechanism, PackLibrary, Catalog, Dossier, AppShowcase,
    Privacy, Download, Footer, ThemeToggle, icons, UI primitives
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
  prerender.mjs             # inject the SSR markup into dist/index.html
  build-brand-assets.mjs    # share card, icons, ICO, manifest
  build-web-audio.py        # WAVs -> public/audio MP3s
  build-diagram-dark.py     # Paper diagram -> dark diagram
  check-web-assets.py       # keyboard/pack/audio/image sync
```

## Audio demo

- The sound is the real pack library, normalized to one down-stroke sample per physical key and encoded to 96 kbps mono MP3. 11 packs × 62 keys = 682 files, 1.5 MB total.
- Only the active pack is preloaded: after idle, or on the first key press. Save-Data connections skip the preload. Selecting a pack rebuilds the player map and previews a `J` click. The active pack is remembered in `localStorage`.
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
- Ten packs are MIT; AULA F75 Max is CC0-1.0.
- Screenshots and the signal-path diagram come from the app repository's `assets/` folder.
- Version references are `v1.8.0`. Update `Hero`, `Download`, and the meta copy when the app release changes.
- Keep the footer credits and the pack dossier links when editing. The audio is redistributed under the upstream MIT/CC0 terms.

Useful links:

- App source: <https://github.com/sumanthrmalagar/MechKeys>
- Releases: <https://github.com/sumanthrmalagar/MechKeys/releases>
- Pack notices: <https://github.com/sumanthrmalagar/MechKeys/blob/main/sounds/packs/THIRD_PARTY_NOTICES.md>
- Security policy: <https://github.com/sumanthrmalagar/MechKeys/blob/main/SECURITY.md>

## Deploy

The build is a static `dist/` folder. `base: './'` means it works at a root domain or a subpath. Deploy it to any static host; this repository has no GitHub Pages workflow. `npm run build` prerenders the page, and `public/404.html` is picked up by hosts that support a custom not-found page.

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
