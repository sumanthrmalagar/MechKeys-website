import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { PacksIndex } from './components/PacksIndex'
import { setAssetBase } from './lib/asset'

setAssetBase('../')

const container = document.getElementById('root')!

const app = (
  <StrictMode>
    <PacksIndex />
  </StrictMode>
)

if (container.hasChildNodes()) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
