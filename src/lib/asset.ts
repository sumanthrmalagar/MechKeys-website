declare const __ASSET_BASE__: string

export function asset(path: string): string {
  return `${__ASSET_BASE__}${path.replace(/^\/+/, '')}`
}
