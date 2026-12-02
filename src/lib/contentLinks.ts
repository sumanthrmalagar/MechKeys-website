// Content pages use relative links so the build works at a domain root or a
// GitHub Pages subpath. Pack, audio, software, and schema pages sit one
// directory down; privacy, releases, security, and license are at the root.
export type ContentSection =
  | 'packs'
  | 'privacy'
  | 'releases'
  | 'security'
  | 'license'
  | 'audio'
  | 'software'
  | 'pack-schema'

export function contentLinks(section: ContentSection) {
  const nested =
    section === 'packs' ||
    section === 'audio' ||
    section === 'software' ||
    section === 'pack-schema'
  const root = nested ? '../' : './'

  return {
    home: root,
    packs: section === 'packs' ? './' : `${root}packs/`,
    releases: `${root}releases.html`,
    security: `${root}security.html`,
    license: `${root}license.html`,
    privacy: `${root}privacy.html`,
    guide: `${root}installation-guide.html`,
    licenseFile: `${root}LICENSE.txt`,
    audio:
      section === 'audio'
        ? './audio.html'
        : `${root}licenses/audio.html`,
    software:
      section === 'software'
        ? './software.html'
        : `${root}licenses/software.html`,
    packSchema:
      section === 'pack-schema'
        ? './pack-schema.html'
        : `${root}docs/pack-schema.html`,
  }
}
