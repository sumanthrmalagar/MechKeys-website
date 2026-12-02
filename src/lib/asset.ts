// Pages live at different depths (/, /packs/, /privacy/). The build uses a
// relative base so the site stays portable under a domain root or a subpath;
// each entry sets the prefix for the page it mounts.
let assetBase = './'

export function setAssetBase(next: string) {
  assetBase = next
}

export function asset(path: string): string {
  return `${assetBase}${path.replace(/^\/+/, '')}`
}
