import { renderToString } from 'react-dom/server'
import App from './App'
import { InstallationGuide } from './components/InstallationGuide'

export function render(): string {
  return renderToString(<App />)
}

export function renderGuide(): string {
  return renderToString(<InstallationGuide />)
}
