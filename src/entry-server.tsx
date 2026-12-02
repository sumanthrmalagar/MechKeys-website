import { renderToString } from 'react-dom/server'
import App from './App'
import { AudioLicensesPage } from './components/AudioLicensesPage'
import { InstallationGuide } from './components/InstallationGuide'
import { LicensePage } from './components/LicensePage'
import { PackPage } from './components/PackPage'
import { PackSchemaPage } from './components/PackSchemaPage'
import { PacksIndex } from './components/PacksIndex'
import { PrivacyPage } from './components/PrivacyPage'
import { ReleasesPage } from './components/ReleasesPage'
import { SecurityPage } from './components/SecurityPage'
import { SoftwareNoticesPage } from './components/SoftwareNoticesPage'
import { packs } from './data/packs'
import { setAssetBase } from './lib/asset'

export function render(): string {
  setAssetBase('./')
  return renderToString(<App />)
}

export function renderGuide(): string {
  setAssetBase('./')
  return renderToString(<InstallationGuide />)
}

export function renderPacks(): string {
  setAssetBase('../')
  return renderToString(<PacksIndex />)
}

export function renderPack(id: string): string {
  const pack = packs.find((item) => item.id === id)
  if (!pack) throw new Error(`Unknown pack: ${id}`)
  setAssetBase('../')
  return renderToString(<PackPage pack={pack} />)
}

export function renderPrivacy(): string {
  setAssetBase('./')
  return renderToString(<PrivacyPage />)
}

export function renderReleases(): string {
  setAssetBase('./')
  return renderToString(<ReleasesPage />)
}

export function renderSecurity(): string {
  setAssetBase('./')
  return renderToString(<SecurityPage />)
}

export function renderLicense(): string {
  setAssetBase('./')
  return renderToString(<LicensePage />)
}

export function renderAudioLicenses(): string {
  setAssetBase('../')
  return renderToString(<AudioLicensesPage />)
}

export function renderPackSchema(): string {
  setAssetBase('../')
  return renderToString(<PackSchemaPage />)
}

export function renderSoftwareNotices(): string {
  setAssetBase('../')
  return renderToString(<SoftwareNoticesPage />)
}

export { packs }
