import { memo } from 'react'
import { useSoundDemo } from './audio/useSoundDemo'
import { AppShowcase } from './components/AppShowcase'
import { Download } from './components/Download'
import { Footer } from './components/Footer'
import { GuideCallout } from './components/GuideCallout'
import { Hero } from './components/Hero'
import { Mechanism } from './components/Mechanism'
import { Nav } from './components/Nav'
import { PackLibrary } from './components/PackLibrary'
import { Privacy } from './components/Privacy'
import { SoundDemo } from './components/SoundDemo'
import { Welcome } from './components/Welcome'
import { useTheme } from './theme/useTheme'

// The demo's pressed/isTyping state changes on every keystroke. Keep the static
// surfaces out of that render path; only the sound demo and library react to it.
const StaticNav = memo(Nav)
const StaticHero = memo(Hero)
const StaticMechanism = memo(Mechanism)
const StaticPackLibrary = memo(PackLibrary)
const StaticAppShowcase = memo(AppShowcase)
const StaticPrivacy = memo(Privacy)
const StaticDownload = memo(Download)
const StaticGuideCallout = memo(GuideCallout)
const StaticFooter = memo(Footer)

export default function App() {
  const demo = useSoundDemo()
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      <Welcome />

      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2.5 focus:text-[13px] focus:font-medium focus:text-paper"
        href="#main"
      >
        Skip to content
      </a>

      <StaticNav theme={theme} onToggleTheme={toggleTheme} />

      <main id="main">
        <StaticHero />
        <SoundDemo demo={demo} />
        <StaticMechanism />
        <StaticPackLibrary
          activePack={demo.activePack}
          onSelect={demo.selectPack}
          onAudition={demo.audition}
          onPrefetch={demo.preloadPack}
        />
        <StaticAppShowcase />
        <StaticPrivacy />
        <StaticDownload />
        <StaticGuideCallout />
      </main>

      <StaticFooter />
    </>
  )
}
