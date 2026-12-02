import { StrictMode } from 'react'
import type { ComponentType } from 'react'
import { createRoot } from 'react-dom/client'
import { AudioLicensesPage } from './components/AudioLicensesPage'
import { InstallationGuide } from './components/InstallationGuide'
import { LicensePage } from './components/LicensePage'
import { PackSchemaPage } from './components/PackSchemaPage'
import { PrivacyPage } from './components/PrivacyPage'
import { ReleasesPage } from './components/ReleasesPage'
import { SecurityPage } from './components/SecurityPage'
import { SoftwareNoticesPage } from './components/SoftwareNoticesPage'
import { setAssetBase } from './lib/asset'

// Production prerenders the content pages and ships no client JavaScript for
// them. The Vite dev server does not run the prerender pass, so it serves this
// entry to render the same components in the browser. It is injected by a
// serve-only plugin in vite.config.ts and is never part of the production HTML.
const pages: Record<string, ComponentType> = {
  '/installation-guide.html': InstallationGuide,
  '/privacy.html': PrivacyPage,
  '/releases.html': ReleasesPage,
  '/security.html': SecurityPage,
  '/license.html': LicensePage,
  '/licenses/audio.html': AudioLicensesPage,
  '/licenses/software.html': SoftwareNoticesPage,
  '/docs/pack-schema.html': PackSchemaPage,
}

const path = window.location.pathname.replace(/\/+$/, '')
const Page = pages[path]

if (Page) {
  const depth = path.split('/').filter(Boolean).length
  setAssetBase(depth > 1 ? '../' : './')

  const container = document.getElementById('root')!
  createRoot(container).render(
    <StrictMode>
      <Page />
    </StrictMode>,
  )
}
