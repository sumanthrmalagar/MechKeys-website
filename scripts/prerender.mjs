import { readFile, readdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const distDir = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')
const htmlPath = path.join(distDir, 'index.html')

const ssrFiles = await readdir(ssrDir)
const entryName = ssrFiles.find((file) => /^entry-server\.(js|mjs)$/.test(file))
if (!entryName) {
  throw new Error(`No entry-server bundle found in ${ssrDir}`)
}

const { render } = await import(pathToFileURL(path.join(ssrDir, entryName)).href)
if (typeof render !== 'function') {
  throw new Error('The SSR bundle did not export render()')
}

const markup = render()
const marker = '<div id="root"></div>'
const html = await readFile(htmlPath, 'utf8')
if (!html.includes(marker)) {
  throw new Error(`Prerender marker not found in ${htmlPath}`)
}

await writeFile(
  htmlPath,
  html.replace(marker, () => `<div id="root">${markup}</div>`),
)
await rm(ssrDir, { recursive: true, force: true })

console.log(
  `Prerendered ${markup.length.toLocaleString('en-US')} characters into dist/index.html`,
)
