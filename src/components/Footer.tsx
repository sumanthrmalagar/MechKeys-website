import { KeycapMark } from './KeycapMark'
import { Container } from './Container'

const groups = [
  {
    title: 'Product',
    links: [
      { label: 'Listen', href: '#sound' },
      { label: 'Sound packs', href: '#packs' },
      { label: 'The app', href: '#app' },
      { label: 'Installation guide', href: './installation-guide.html' },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'GitHub', href: 'https://github.com/sumanthrmalagar/MechKeys' },
      {
        label: 'Releases',
        href: 'https://github.com/sumanthrmalagar/MechKeys/releases',
      },
      {
        label: 'Security',
        href: 'https://github.com/sumanthrmalagar/MechKeys/blob/main/SECURITY.md',
      },
      {
        label: 'MIT License',
        href: 'https://github.com/sumanthrmalagar/MechKeys/blob/main/LICENSE',
      },
      {
        label: 'Issues',
        href: 'https://github.com/sumanthrmalagar/MechKeys/issues',
      },
    ],
  },
  {
    title: 'Docs',
    links: [
      {
        label: 'README',
        href: 'https://github.com/sumanthrmalagar/MechKeys#readme',
      },
      {
        label: 'Pack schema',
        href: 'https://github.com/sumanthrmalagar/MechKeys/blob/main/PACK_SCHEMA.md',
      },
      {
        label: 'Audio notices',
        href: 'https://github.com/sumanthrmalagar/MechKeys/blob/main/sounds/packs/THIRD_PARTY_NOTICES.md',
      },
      {
        label: 'Software notices',
        href: 'https://github.com/sumanthrmalagar/MechKeys/blob/main/THIRD_PARTY_NOTICES.md',
      },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-line-strong pb-6 pt-12">
      <Container>
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,minmax(0,0.55fr))] lg:gap-9">
          <div className="lg:pr-10">
            <a
              className="inline-flex items-center gap-2.5"
              href="#top"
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

          {groups.map((group) => (
            <div key={group.title}>
              <h2 className="mb-3 font-mono text-[9.5px] uppercase tracking-[0.13em] text-faint">
                {group.title}
              </h2>
              <ul className="flex flex-col gap-2">
                {group.links.map((link) => {
                  const external = link.href.startsWith('http')
                  return (
                    <li key={link.label}>
                      <a
                        className="inline-block py-0.5 text-[12px] text-muted transition-colors duration-150 hover:text-rust"
                        href={link.href}
                        {...(external
                          ? { target: '_blank', rel: 'noreferrer' }
                          : {})}
                      >
                        {link.label}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-4 font-mono text-[9.5px] leading-[1.6] tracking-[0.05em] text-faint sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          <span>
            <a
              className="border-b border-line text-muted transition-colors hover:border-rust hover:text-rust"
              href="./LICENSE.txt"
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
