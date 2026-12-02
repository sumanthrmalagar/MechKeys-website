import { readFile, readdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const distDir = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const ssrFiles = await readdir(ssrDir)
const entryName = ssrFiles.find((file) => /^entry-server\.(js|mjs)$/.test(file))
if (!entryName) {
  throw new Error(`No entry-server bundle found in ${ssrDir}`)
}

const { render, renderGuide } = await import(
  pathToFileURL(path.join(ssrDir, entryName)).href
)
if (typeof render !== 'function' || typeof renderGuide !== 'function') {
  throw new Error('The SSR bundle did not export both render() and renderGuide()')
}

const pages = [
  {
    name: 'home',
    htmlPath: path.join(distDir, 'index.html'),
    render,
  },
  {
    name: 'installation guide',
    htmlPath: path.join(distDir, 'installation-guide.html'),
    render: renderGuide,
  },
]

const marker = '<div id="root"></div>'

for (const page of pages) {
  const markup = page.render()
  const html = await readFile(page.htmlPath, 'utf8')
  if (!html.includes(marker)) {
    throw new Error(`Prerender marker not found in ${page.htmlPath}`)
  }

  await writeFile(
    page.htmlPath,
    html.replace(marker, () => `<div id="root">${markup}</div>`),
  )
  console.log(
    `Prerendered ${markup.length.toLocaleString('en-US')} characters into ${path.relative(root, page.htmlPath)}`,
  )
}

await rm(ssrDir, { recursive: true, force: true })
