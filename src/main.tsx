import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import { setAssetBase } from './lib/asset'

setAssetBase('./')

const container = document.getElementById('root')!

// The production build prerenders the page into #root; hydration adopts it.
// Vite's dev server ships an empty root, so fall back to a client render.
if (container.hasChildNodes()) {
  hydrateRoot(
    container,
    <StrictMode>
      <App />
    </StrictMode>,
  )
} else {
  createRoot(container).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
