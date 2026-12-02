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

const {
  render,
  renderGuide,
  renderPacks,
  renderPack,
  renderPrivacy,
  renderReleases,
  renderSecurity,
  renderLicense,
  renderAudioLicenses,
  renderPackSchema,
  renderSoftwareNotices,
  packs,
} = await import(pathToFileURL(path.join(ssrDir, entryName)).href)

if (
  typeof render !== 'function' ||
  typeof renderGuide !== 'function' ||
  typeof renderPacks !== 'function' ||
  typeof renderPack !== 'function' ||
  typeof renderPrivacy !== 'function' ||
  typeof renderReleases !== 'function' ||
  typeof renderSecurity !== 'function' ||
  typeof renderLicense !== 'function' ||
  typeof renderAudioLicenses !== 'function' ||
  typeof renderPackSchema !== 'function' ||
  typeof renderSoftwareNotices !== 'function' ||
  !Array.isArray(packs)
) {
  throw new Error(
    'The SSR bundle did not export every page render plus the pack list',
  )
}

const marker = '<div id="root"></div>'

function escapeHtml(value) {
  return String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[character],
  )
}

function replaceJsonLd(html, id, data, file) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  const pattern = new RegExp(
    `(<script type="application/ld\\+json" id="${id}">)[\\s\\S]*?(</script>)`,
  )
  if (!pattern.test(html)) {
    throw new Error(`JSON-LD marker "${id}" not found in ${file}`)
  }
  return html.replace(pattern, `$1${json}$2`)
}

function replaceTitle(html, value, file) {
  const pattern = /(<title[^>]*data-pack-meta="title"[^>]*>)[\s\S]*?(<\/title>)/
  if (!pattern.test(html)) {
    throw new Error(`Pack title marker not found in ${file}`)
  }
  return html.replace(pattern, `$1${escapeHtml(value)}$2`)
}

function replaceMeta(html, key, value, file) {
  const pattern = new RegExp(`<meta[^>]*data-pack-meta="${key}"[^>]*>`)
  if (!pattern.test(html)) {
    throw new Error(`Pack meta "${key}" not found in ${file}`)
  }
  return html.replace(pattern, (tag) => {
    if (!/content="[^"]*"/.test(tag)) {
      throw new Error(`Pack meta "${key}" has no content attribute in ${file}`)
    }
    return tag.replace(/content="[^"]*"/, `content="${escapeHtml(value)}"`)
  })
}

function injectPacksJsonLd(html, file) {
  return replaceJsonLd(
    html,
    'packs-jsonld',
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'MechKeys sound packs',
      numberOfItems: packs.length,
      itemListElement: packs.map((pack, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: pack.name,
        url: `./${pack.id}.html`,
      })),
    },
    file,
  )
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
  {
    name: 'pack library',
    htmlPath: path.join(distDir, 'packs/index.html'),
    render: renderPacks,
    transform: injectPacksJsonLd,
  },
  {
    name: 'privacy',
    htmlPath: path.join(distDir, 'privacy.html'),
    render: renderPrivacy,
  },
  {
    name: 'releases',
    htmlPath: path.join(distDir, 'releases.html'),
    render: renderReleases,
  },
  {
    name: 'security',
    htmlPath: path.join(distDir, 'security.html'),
    render: renderSecurity,
  },
  {
    name: 'license',
    htmlPath: path.join(distDir, 'license.html'),
    render: renderLicense,
  },
  {
    name: 'audio licenses',
    htmlPath: path.join(distDir, 'licenses/audio.html'),
    render: renderAudioLicenses,
  },
  {
    name: 'software notices',
    htmlPath: path.join(distDir, 'licenses/software.html'),
    render: renderSoftwareNotices,
  },
  {
    name: 'pack schema',
    htmlPath: path.join(distDir, 'docs/pack-schema.html'),
    render: renderPackSchema,
  },
]

for (const page of pages) {
  let html = await readFile(page.htmlPath, 'utf8')
  if (!html.includes(marker)) {
    throw new Error(`Prerender marker not found in ${page.htmlPath}`)
  }

  const markup = page.render()
  html = html.replace(marker, () => `<div id="root">${markup}</div>`)
  if (page.transform) {
    html = page.transform(html, page.htmlPath)
  }

  await writeFile(page.htmlPath, html)
  console.log(
    `Prerendered ${markup.length.toLocaleString('en-US')} characters into ${path.relative(root, page.htmlPath)}`,
  )
}

// These pages are complete static HTML. Their client entries were removed so a
// content page never pays for React hydration; keep it that way.
const staticContentPages = [
  'installation-guide.html',
  'privacy.html',
  'releases.html',
  'security.html',
  'license.html',
  'licenses/audio.html',
  'licenses/software.html',
  'docs/pack-schema.html',
]

for (const file of staticContentPages) {
  const html = await readFile(path.join(distDir, file), 'utf8')
  if (/<script[^>]+type="module"/.test(html)) {
    throw new Error(
      `Static page ${file} unexpectedly ships client JavaScript. ` +
        'Leave it out of the hydrated entry list, or update this guard.',
    )
  }
}

const templatePath = path.join(distDir, 'packs/pack.html')
const template = await readFile(templatePath, 'utf8')
if (!template.includes(marker)) {
  throw new Error(`Prerender marker not found in ${templatePath}`)
}

for (const pack of packs) {
  const title = `${pack.name} sound test — MechKeys`
  const description = `${pack.description} Creator: ${pack.author}. License: ${pack.license}. ${pack.samples} samples.`

  let html = template
  html = replaceTitle(html, title, templatePath)
  html = replaceMeta(html, 'description', description, templatePath)
  html = replaceMeta(html, 'og-title', title, templatePath)
  html = replaceMeta(html, 'og-description', description, templatePath)
  html = replaceMeta(html, 'twitter-title', title, templatePath)
  html = replaceMeta(html, 'twitter-description', description, templatePath)
  html = replaceJsonLd(
    html,
    'pack-jsonld',
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: `${pack.name} sound pack`,
      description: pack.description,
      creator: { '@type': 'Person', name: pack.author },
      license: pack.licenseUrl,
      isBasedOn: pack.source,
      isPartOf: { '@type': 'SoftwareApplication', name: 'MechKeys' },
      keywords: [
        'mechanical keyboard',
        'keyboard sound test',
        pack.brand,
        pack.switchName,
        pack.typeLabel,
      ].join(', '),
    },
    templatePath,
  )
  html = html.replace(marker, () => `<div id="root">${renderPack(pack.id)}</div>`)
  html = html.replace(/ data-pack-meta="[^"]*"/g, '')

  const target = path.join(distDir, 'packs', `${pack.id}.html`)
  await writeFile(target, html)
  console.log(`Prerendered ${path.relative(root, target)}`)
}

await rm(templatePath)
await rm(ssrDir, { recursive: true, force: true })
