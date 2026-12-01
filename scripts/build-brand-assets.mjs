import { copyFile, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { Resvg } from '@resvg/resvg-js'

const root = process.cwd()
const publicDir = path.join(root, 'public')

const mark = `
  <path fill="#0A0A0A" d="M 67 40 L 179 40 A 58 58 0 0 1 237 98 L 237 170 A 58 58 0 0 1 179 228 L 67 228 A 38 38 0 0 1 29 190 L 29 78 A 38 38 0 0 1 67 40 Z"/>
  <path fill="#EC4D26" d="M 57 28 L 169 28 A 58 58 0 0 1 227 86 L 227 158 A 58 58 0 0 1 169 216 L 57 216 A 38 38 0 0 1 19 178 L 19 66 A 38 38 0 0 1 57 28 Z"/>
  <path fill="#E1D5BD" d="M 58 41 L 170 41 A 44 44 0 0 1 214 85 L 214 159 A 44 44 0 0 1 170 203 L 58 203 A 26 26 0 0 1 32 177 L 32 67 A 26 26 0 0 1 58 41 Z"/>
  <path fill="#0A0A0A" d="M 63 174 L 63 70 L 89 70 L 123 130 L 157 70 L 183 70 L 183 174 L 157 174 L 157 110 L 123 166 L 89 110 L 89 174 Z"/>
`

function render(svg, width) {
  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: width },
    font: {
      loadSystemFonts: true,
      defaultFontFamily: 'Georgia',
    },
  })
  return resvg.render().asPng()
}

async function main() {
  const ogSvg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#f4efe6"/>
    <rect x="0" y="556" width="1200" height="74" fill="#ece4d7"/>
    <g transform="translate(80 92) scale(0.586)">${mark}</g>
    <text x="258" y="178" font-family="Georgia, 'Times New Roman', serif" font-size="78" fill="#2b2621">MechKeys</text>
    <text x="258" y="238" font-family="Georgia, 'Times New Roman', serif" font-size="40" font-style="italic" fill="#a94f2c">Every key, in its own voice.</text>
    <line x1="80" y1="296" x2="1120" y2="296" stroke="#2b2621" stroke-opacity="0.22" stroke-width="1"/>
    <text x="80" y="356" font-family="Consolas, 'Courier New', monospace" font-size="18" letter-spacing="3.2" fill="#6b6258">SYSTEM-WIDE MECHANICAL KEYBOARD SOUNDS</text>
    <text x="80" y="420" font-family="Segoe UI, Arial, sans-serif" font-size="24" fill="#2b2621">11 licensed packs</text>
    <text x="400" y="420" font-family="Segoe UI, Arial, sans-serif" font-size="24" fill="#2b2621">Windows + Linux</text>
    <text x="720" y="420" font-family="Segoe UI, Arial, sans-serif" font-size="24" fill="#2b2621">No account. No telemetry.</text>
    <text x="80" y="470" font-family="Consolas, 'Courier New', monospace" font-size="17" letter-spacing="1.4" fill="#74695b">TEN MIT PACKS · ONE CC0 PACK · REAL RECORDED AUDIO</text>
    <text x="80" y="598" font-family="Consolas, 'Courier New', monospace" font-size="16" letter-spacing="1.6" fill="#74695b">v1.8.0 · MIT · OPEN SOURCE</text>
    <text x="1120" y="598" text-anchor="end" font-family="Consolas, 'Courier New', monospace" font-size="16" letter-spacing="1.6" fill="#74695b">48 VOICES · NO TYPED TEXT</text>
  </svg>`

  const iconSvg = (size) => `
  <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">
    <rect width="512" height="512" fill="#f4efe6"/>
    <g transform="translate(76 76) scale(1.40625)">${mark}</g>
  </svg>`

  const small = await readFile(
    path.join(publicDir, 'images', 'brand', 'mechkeys-symbol-small.svg'),
  )

  await writeFile(path.join(publicDir, 'og-image.png'), render(ogSvg, 1200))
  await writeFile(path.join(publicDir, 'icon-192.png'), render(iconSvg(512), 192))
  await writeFile(path.join(publicDir, 'icon-512.png'), render(iconSvg(512), 512))
  await writeFile(
    path.join(publicDir, 'apple-touch-icon.png'),
    render(iconSvg(512), 180),
  )
  await writeFile(
    path.join(publicDir, 'favicon-32.png'),
    render(small.toString('utf8'), 32),
  )
  await copyFile(
    path.join(publicDir, 'images', 'brand', 'mechkeys-symbol-small.svg'),
    path.join(publicDir, 'favicon.svg'),
  )

  // ICO container with 16 px and 32 px PNG payloads.
  const png16 = render(small.toString('utf8'), 16)
  const png32 = render(small.toString('utf8'), 32)
  const images = [
    { size: 16, data: png16 },
    { size: 32, data: png32 },
  ]
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(images.length, 4)
  const entries = []
  let offset = 6 + images.length * 16
  for (const image of images) {
    const entry = Buffer.alloc(16)
    entry.writeUInt8(image.size === 256 ? 0 : image.size, 0)
    entry.writeUInt8(image.size === 256 ? 0 : image.size, 1)
    entry.writeUInt8(0, 2)
    entry.writeUInt8(0, 3)
    entry.writeUInt16LE(1, 4)
    entry.writeUInt16LE(32, 6)
    entry.writeUInt32LE(image.data.length, 8)
    entry.writeUInt32LE(offset, 12)
    entries.push(entry)
    offset += image.data.length
  }
  await writeFile(
    path.join(publicDir, 'favicon.ico'),
    Buffer.concat([header, ...entries, ...images.map((image) => image.data)]),
  )

  const manifest = {
    name: 'MechKeys',
    short_name: 'MechKeys',
    description:
      'System-wide mechanical keyboard sounds for Windows and Linux. Eleven licensed packs, no account, no telemetry, no typed text.',
    start_url: './',
    scope: './',
    display: 'standalone',
    background_color: '#f4efe6',
    theme_color: '#f4efe6',
    icons: [
      { src: './icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: './icon-512.png', sizes: '512x512', type: 'image/png' },
      {
        src: './icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  }
  await writeFile(
    path.join(publicDir, 'manifest.webmanifest'),
    `${JSON.stringify(manifest, null, 2)}\n`,
  )

  console.log('Brand assets written to public/')
}

await main()
