import type { ReactNode } from 'react'
import type { ContentSection } from '../lib/contentLinks'
import { contentLinks } from '../lib/contentLinks'
import { repoUrl } from '../data/links'
import { DownloadIcon } from './Icons'
import { KeycapMark } from './KeycapMark'
import { Container } from './Container'
import { buttonClass } from './buttons'

const projectLinks = [
  { label: 'GitHub', href: repoUrl },
  { label: 'Issues', href: `${repoUrl}/issues` },
]



function FooterLink({
  label,
  href,
  current,
}: {
  label: string
  href: string
  current?: boolean
}) {
  const external = href.startsWith('http')

  return (
    <li>
      <a
        className={`inline-block py-0.5 text-[12px] transition-colors duration-150 hover:text-rust ${
          current ? 'text-rust' : 'text-muted'
        }`}
        href={href}
        aria-current={current ? 'page' : undefined}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      >
        {label}
      </a>
    </li>
  )
}

function FooterGroup({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div>
      <h2 className="mb-3 font-mono text-[9.5px] uppercase tracking-[0.13em] text-faint">
        {title}
      </h2>
      <ul className="flex flex-col gap-2">{children}</ul>
    </div>
  )
}

export function ContentHeader({ section }: { section: ContentSection }) {
  const links = contentLinks(section)

  return (
    <header id="top" className="border-b border-line">
      <Container className="flex h-[76px] items-center gap-6 lg:h-[84px]">
        <a
          className="inline-flex flex-none items-center gap-2.5"
          href={links.home}
          aria-label="MechKeys home"
        >
          <KeycapMark />
          <span className="hidden font-serif text-[25px] leading-none tracking-[-0.01em] min-[400px]:inline">
            MechKeys
          </span>
        </a>

        <nav
          className="ml-auto hidden items-center gap-5 md:flex"
          aria-label="Content pages"
        >
          <a
            className={`nav-link ${section === 'packs' ? 'text-ink' : ''}`}
            href={links.packs}
            aria-current={section === 'packs' ? 'page' : undefined}
          >
            Packs
          </a>
          <a
            className={`nav-link ${section === 'releases' ? 'text-ink' : ''}`}
            href={links.releases}
            aria-current={section === 'releases' ? 'page' : undefined}
          >
            Releases
          </a>
          <a className="nav-link" href={links.guide}>
            Installation guide
          </a>
          <a
            className={`nav-link ${section === 'privacy' ? 'text-ink' : ''}`}
            href={links.privacy}
            aria-current={section === 'privacy' ? 'page' : undefined}
          >
            Privacy
          </a>
        </nav>

        <a
          className={`${buttonClass('ink', 'sm')} ml-auto md:ml-0`}
          href={links.releases}
        >
          <DownloadIcon className="size-3.5" />
          Download
        </a>
      </Container>
    </header>
  )
}

export function ContentFooter({ section }: { section: ContentSection }) {
  const links = contentLinks(section)

  return (
    <footer className="border-t border-line-strong pb-6 pt-12">
      <Container>
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,minmax(0,0.55fr))] lg:gap-9">
          <div className="lg:pr-10">
            <a
              className="inline-flex items-center gap-2.5"
              href={links.home}
              aria-label="MechKeys home"
            >
              <KeycapMark />
              <span className="font-serif text-[25px] leading-none tracking-[-0.01em]">
                MechKeys
              </span>
            </a>
            <p className="mt-3.5 max-w-[30ch] text-[12px] leading-[1.65] text-faint">
              The switch you chose, everywhere you type. System-wide mechanical
              keyboard sounds for Windows and Linux.
            </p>
          </div>

          <FooterGroup title="Product">
            <FooterLink
              label="Pack library"
              href={links.packs}
              current={section === 'packs'}
            />
            <FooterLink
              label="Releases"
              href={links.releases}
              current={section === 'releases'}
            />
            <FooterLink label="Installation guide" href={links.guide} />
            <FooterLink
              label="Privacy"
              href={links.privacy}
              current={section === 'privacy'}
            />
            <FooterLink label="Home" href={links.home} />
          </FooterGroup>

          <FooterGroup title="Project">
            {projectLinks.map((link) => (
              <FooterLink key={link.label} {...link} />
            ))}
            <FooterLink
              label="Security"
              href={links.security}
              current={section === 'security'}
            />
            <FooterLink
              label="License"
              href={links.license}
              current={section === 'license'}
            />
          </FooterGroup>

          <FooterGroup title="Docs">
            <FooterLink label="README" href={`${repoUrl}#readme`} />
            <FooterLink
              label="Pack schema"
              href={links.packSchema}
              current={section === 'pack-schema'}
            />
            <FooterLink
              label="Audio notices"
              href={links.audio}
              current={section === 'audio'}
            />
            <FooterLink
              label="Software notices"
              href={links.software}
              current={section === 'software'}
            />
          </FooterGroup>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-4 font-mono text-[9.5px] leading-[1.6] tracking-[0.05em] text-faint sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          <span>
            <a
              className="border-b border-line text-muted transition-colors hover:border-rust hover:text-rust"
              href={links.license}
            >
              MIT
            </a>{' '}
            © 2026 MechKeys · Made in the open
          </span>
          <span className="max-w-[62ch] sm:text-right">
            Audio: Shreyas, tplai, Chris Brodie, Ploszy, SL4RZX. Not affiliated
            with any keyboard or switch manufacturer.
          </span>
          <a
            className="whitespace-nowrap text-muted transition-colors hover:text-rust"
            href="#top"
          >
            Back to top ↑
          </a>
        </div>
      </Container>
    </footer>
  )
}
