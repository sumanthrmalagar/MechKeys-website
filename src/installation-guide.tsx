import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource-variable/inter/wght.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './index.css'
import { InstallationGuide } from './components/InstallationGuide'
import { setAssetBase } from './lib/asset'

setAssetBase('./')

const container = document.getElementById('root')!

const app = (
  <StrictMode>
    <InstallationGuide />
  </StrictMode>
)

// The production build prerenders the guide into #root; hydrate it.
// Vite's dev server ships an empty root, so fall back to a client render.
if (container.hasChildNodes()) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
