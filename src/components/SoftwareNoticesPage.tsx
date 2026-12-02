import { repoUrl } from '../data/links'
import { contentLinks } from '../lib/contentLinks'
import { ArrowRightIcon } from './Icons'
import { ContentFooter, ContentHeader } from './ContentChrome'
import { Container } from './Container'
import { SectionLabel } from './SectionLabel'

const noticesUrl = `${repoUrl}/blob/main/THIRD_PARTY_NOTICES.md`

const components = [
  ['Python', '3.12 / 3.13 (per build)', 'PSF-2.0', 'https://www.python.org/'],
  ['Tcl/Tk', '8.6', 'BSD-style', 'https://www.tcl.tk/software/tcltk/license.html'],
  ['pynput', '1.8.2', 'LGPL-3.0', 'https://github.com/moses-palmer/pynput'],
  ['pystray', '0.19.5', 'LGPL-3.0', 'https://github.com/moses-palmer/pystray'],
  ['python-xlib', '0.33', 'LGPL-2.1+', 'https://github.com/python-xlib/python-xlib'],
  ['libsndfile', '1.2.2', 'LGPL-2.1+', 'https://github.com/libsndfile/libsndfile'],
  ['sounddevice', '0.5.6', 'MIT', 'https://github.com/spatialaudio/python-sounddevice'],
  ['PortAudio', 'V19.6.0', 'MIT', 'https://www.portaudio.com/'],
  ['soundfile', '0.14.0', 'BSD-3-Clause', 'https://github.com/bastibe/python-soundfile'],
  ['numpy', '2.5.5', 'BSD-3-Clause', 'https://numpy.org/'],
  ['Pillow', '13.0.0', 'HPND', 'https://python-pillow.org/'],
  ['six', '1.17.0', 'MIT', 'https://github.com/benjaminp/six'],
  ['cffi', '2.1.1', 'MIT', 'https://cffi.readthedocs.io/'],
  ['pycparser', '3.12', 'BSD-3-Clause', 'https://github.com/eliben/pycparser'],
  ['typing_extensions', '4.16.0', 'PSF-2.0', 'https://github.com/python/typing_extensions'],
  ['evdev', '2.0.0', 'BSD-3-Clause', 'https://github.com/gvalkov/python-evdev'],
  ['PyYAML', '6.0.4', 'MIT', 'https://pyyaml.org/'],
  ['charset-normalizer', '3.5.3', 'MIT', 'https://github.com/jawah/charset_normalizer'],
  ['PyInstaller', '6.22.3', 'GPL-2.0-or-later with bootloader exception', 'https://pyinstaller.org/'],
  ['OpenSSL', '3.x', 'Apache-2.0', 'https://www.openssl.org/'],
  ['libffi', '3.x', 'MIT', 'https://github.com/libffi/libffi'],
  ['zlib', '1.3.x', 'zlib', 'https://zlib.net/'],
  ['Expat', '2.x', 'MIT', 'https://libexpat.github.io/'],
  ['bzip2', '1.0.x', 'BSD-like', 'https://sourceware.org/bzip2/'],
  ['xz/liblzma', '5.x', 'Public domain', 'https://tukaani.org/xz/'],
  ['Microsoft Visual C++ runtime', '14.x', 'Microsoft redistributable', 'https://learn.microsoft.com/cpp/windows/latest-supported-vc-redist'],
]

const attribution = [
  'pynput: Copyright (c) Moses Palmér.',
  'pystray: Copyright (c) Moses Palmér.',
  'python-xlib: Copyright (c) python-xlib contributors.',
  'libsndfile: Copyright (c) Erik de Castro Lopo and contributors.',
  'sounddevice: Copyright (c) 2015-2025 Matthias Geier.',
  'PortAudio: Copyright (c) PortAudio contributors.',
  'soundfile: Copyright (c) 2013 Bastian Bechtold.',
  'numpy: Copyright (c) 2005-2025 NumPy Developers.',
  'Pillow: Copyright (c) 1997-2011 Secret Labs AB and contributors.',
  'six: Copyright (c) 2010-2024 Benjamin Peterson.',
  'cffi: Copyright (c) Armin Rigo, Maciej Fijalkowski and contributors.',
  'pycparser: Copyright (c) 2008-2027 Eli Bendersky.',
  'typing_extensions: Copyright (c) Python contributors.',
  'evdev: Copyright (c) python-evdev contributors.',
  'PyYAML: Copyright (c) 2017-2021 Ingy döt Net and 2006-2016 Kirill Simonov.',
  'charset-normalizer: Copyright (c) 2025 TAHRI Ahmed R.',
  'PyInstaller: Copyright (c) PyInstaller contributors.',
]

const lgpl = [
  ['pynput', 'https://github.com/moses-palmer/pynput'],
  ['pystray', 'https://github.com/moses-palmer/pystray'],
  ['python-xlib', 'https://github.com/python-xlib/python-xlib'],
  ['libsndfile', 'https://github.com/libsndfile/libsndfile'],
]

export function SoftwareNoticesPage() {
  const links = contentLinks('software')

  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2.5 focus:text-[13px] focus:font-medium focus:text-paper"
        href="#software-content"
      >
        Skip to content
      </a>

      <ContentHeader section="software" />

      <main id="software-content">
        <section className="border-b border-line py-[clamp(56px,7vw,90px)]">
          <Container>
            <nav
              aria-label="Breadcrumb"
              className="font-mono text-[9.5px] uppercase tracking-[0.09em] text-faint"
            >
              <a className="transition-colors hover:text-rust" href={links.home}>
                Home
              </a>
              <span aria-hidden="true"> / </span>
              <span className="text-muted">Software notices</span>
            </nav>

            <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end lg:gap-20">
              <div>
                <SectionLabel flush>Legal · Software</SectionLabel>
                <h1 className="mt-4 max-w-[13ch] text-balance font-serif text-[clamp(2.875rem,7vw,5.25rem)] font-normal leading-[0.94] tracking-[-0.03em]">
                  The app is MIT.
                  <br />
                  <em className="italic text-rust">Its dependencies are not all MIT.</em>
                </h1>
                <p className="mt-5 max-w-[58ch] text-[14px] leading-[1.72] text-muted text-pretty">
                  MechKeys bundles Python, audio, tray, and packaging
                  components. This page is the component index; the full license
                  texts travel with the app and the repository.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a className="text-link" href={links.license}>
                    MechKeys MIT license
                    <ArrowRightIcon className="size-3.5" />
                  </a>
                  <a
                    className="text-link"
                    href={noticesUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Full notices ↗
                  </a>
                </div>
              </div>

              <dl className="grid grid-cols-1 gap-x-5 gap-y-4 border-t border-line-strong pt-4 sm:grid-cols-2">
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Components
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    {components.length} listed
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    LGPL
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    {lgpl.length} components
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    App license
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    MIT
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                    Audio
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[1.5] text-ink">
                    Separate notices
                  </dd>
                </div>
              </dl>
            </div>

            <p className="mt-10 border-t border-line pt-3 font-mono text-[9.5px] uppercase leading-[1.7] tracking-[0.06em] text-faint">
              This page is an attribution and license-compliance notice, not
              legal advice. Keep it with any redistributed build.
            </p>
          </Container>
        </section>

        <section
          aria-labelledby="components-heading"
          className="border-b border-line py-[clamp(52px,7vw,86px)]"
        >
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line-strong pb-4">
              <div>
                <SectionLabel flush>Components</SectionLabel>
                <h2
                  id="components-heading"
                  className="mt-3 font-serif text-[clamp(2rem,3.6vw,2.75rem)] font-normal leading-[1.02] tracking-[-0.02em]"
                >
                  What ships inside
                </h2>
              </div>
              <p className="max-w-[42ch] text-[12.5px] leading-[1.6] text-muted">
                Versions follow the app’s lockfiles. The full texts are in the
                repository notice.
              </p>
            </div>

            <div className="mt-6 overflow-x-auto border border-line">
              <table className="w-full min-w-[720px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-line-strong bg-paper-deep font-mono text-[9.5px] uppercase tracking-[0.08em] text-faint">
                    <th className="px-4 py-3 font-normal">Component</th>
                    <th className="px-4 py-3 font-normal">Version</th>
                    <th className="px-4 py-3 font-normal">License</th>
                    <th className="px-4 py-3 font-normal">Source</th>
                  </tr>
                </thead>
                <tbody>
                  {components.map(([name, version, license, source]) => (
                    <tr
                      className="border-b border-line text-[12.5px] text-muted last:border-b-0"
                      key={name}
                    >
                      <td className="px-4 py-3 font-medium text-ink">{name}</td>
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-[11px]">
                        {version}
                      </td>
                      <td className="px-4 py-3">{license}</td>
                      <td className="px-4 py-3">
                        <a
                          className="text-link whitespace-nowrap"
                          href={source}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Source ↗
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 font-mono text-[9.5px] leading-[1.7] tracking-[0.04em] text-faint">
              The packaged app also contains the Python standard library and the
              native libraries required by these components. python-xlib and
              evdev ship only in the Linux build; the Windows build does not
              include them.
            </p>
          </Container>
        </section>

        <section
          aria-labelledby="lgpl-heading"
          className="border-b border-line py-[clamp(52px,7vw,86px)]"
        >
          <Container>
            <div className="grid gap-9 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
              <div>
                <SectionLabel number="01">LGPL</SectionLabel>
                <h2
                  id="lgpl-heading"
                  className="mt-3 text-balance font-serif text-[clamp(2.25rem,4.6vw,3.5rem)] font-normal leading-[0.98] tracking-[-0.02em]"
                >
                  Four components
                  <br />
                  <em className="italic text-rust">carry source obligations.</em>
                </h2>
                <p className="mt-5 max-w-[42ch] text-[13.5px] leading-[1.7] text-muted text-pretty">
                  Complete source for each LGPL component is available at the
                  upstream links. MechKeys’ source is in the public repository.
                  The full LGPL texts are included in the appendix of the
                  repository notice.
                </p>
              </div>

              <div>
                <dl className="border-t border-line-strong">
                  {lgpl.map(([name, source]) => (
                    <div
                      className="flex items-baseline justify-between gap-4 border-b border-line py-4"
                      key={name}
                    >
                      <dt className="font-serif text-[21px] leading-[1.1]">
                        {name}
                      </dt>
                      <dd>
                        <a
                          className="text-link whitespace-nowrap"
                          href={source}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Upstream ↗
                        </a>
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-[12.5px] leading-[1.7] text-muted">
                  <code className="font-mono text-[11px] text-ink">libsndfile</code>{' '}
                  is bundled by python-soundfile; its LGPL-2.1 text is also
                  shipped inside the app as{' '}
                  <code className="font-mono text-[11px] text-ink">
                    _soundfile_data/COPYING
                  </code>
                  .
                </p>
              </div>
            </div>
          </Container>
        </section>

        <section
          aria-labelledby="attribution-heading"
          className="border-b border-line py-[clamp(52px,7vw,86px)]"
        >
          <Container>
            <div className="grid gap-9 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
              <div>
                <SectionLabel number="02">Attribution</SectionLabel>
                <h2
                  id="attribution-heading"
                  className="mt-3 text-balance font-serif text-[clamp(2.25rem,4.6vw,3.5rem)] font-normal leading-[0.98] tracking-[-0.02em]"
                >
                  Copyright
                  <br />
                  <em className="italic text-rust">lines.</em>
                </h2>
              </div>

              <ul className="grid gap-2 border-t border-line-strong pt-4 text-[12.5px] leading-[1.7] text-muted sm:grid-cols-2">
                {attribution.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </Container>
        </section>

        <section
          aria-labelledby="full-text-heading"
          className="py-[clamp(52px,7vw,86px)]"
        >
          <Container>
            <div className="grid gap-9 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
              <div>
                <SectionLabel number="03">Full texts</SectionLabel>
                <h2
                  id="full-text-heading"
                  className="mt-3 text-balance font-serif text-[clamp(2.25rem,4.6vw,3.5rem)] font-normal leading-[0.98] tracking-[-0.02em]"
                >
                  The legal
                  <br />
                  <em className="italic text-rust">appendices.</em>
                </h2>
              </div>

              <div className="border-t border-line-strong pt-4">
                <p className="max-w-[58ch] text-[13.5px] leading-[1.72] text-muted text-pretty">
                  The complete GPLv3, LGPLv2.1, and LGPLv3 texts are published in
                  the repository notice and shipped with the application. This
                  page keeps the component index readable and links to the full
                  text instead of duplicating hundreds of lines of license
                  boilerplate.
                </p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  <a
                    className="text-link"
                    href={noticesUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Full software notices ↗
                  </a>
                  <a className="text-link" href={links.audio}>
                    Audio notices
                    <ArrowRightIcon className="size-3.5" />
                  </a>
                  <a className="text-link" href={links.license}>
                    MechKeys license
                  </a>
                </div>
                <p className="mt-5 font-mono text-[9.5px] leading-[1.7] tracking-[0.04em] text-faint">
                  The sound recordings are separate works; see the audio
                  licenses page for creator, copyright, and source details.
                </p>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <ContentFooter section="software" />
    </>
  )
}
