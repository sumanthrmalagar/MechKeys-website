import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource-variable/inter/wght.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './index.css'
import { PackPage } from './components/PackPage'
import { defaultPackId, getPack, packs } from './data/packs'
import { setAssetBase } from './lib/asset'

setAssetBase('../')

// Production serves /packs/<id>.html. The dev server only knows the shared
// template, so /packs/pack.html?pack=<id> is the preview path.
function readPackId(): string {
  // The query preview exists only for the dev template. In production the
  // prerendered path is authoritative; otherwise ?pack= would hydrate a
  // different pack than the one the server rendered.
  const query = import.meta.env.DEV
    ? new URLSearchParams(window.location.search).get('pack')
    : null
  if (query && packs.some((pack) => pack.id === query)) return query

  const match = window.location.pathname.match(/\/packs\/([^/]+)\.html$/)
  if (match) {
    const id = decodeURIComponent(match[1])
    if (packs.some((pack) => pack.id === id)) return id
  }

  return defaultPackId
}

const container = document.getElementById('root')!
const pack = getPack(readPackId())

const app = (
  <StrictMode>
    <PackPage pack={pack} />
  </StrictMode>
)

if (container.hasChildNodes()) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
