import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { packs } from './src/data/packs.ts'

// Production generates /packs/<id>.html from the shared pack.html template in
// scripts/prerender.mjs. The dev server needs to answer those same URLs.
function packPageFallback(): Plugin {
  return {
    name: 'mechkeys-pack-page-fallback',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url ?? ''
        const pathname = url.split('?')[0]
        const match = pathname.match(/^\/packs\/([^/]+)\.html$/)
        if (!match) return next()

        const id = decodeURIComponent(match[1])
        if (id === 'index' || id === 'pack') return next()
        if (!packs.some((pack) => pack.id === id)) {
          res.statusCode = 404
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
          res.end(
            '<!doctype html><title>Pack not found — MechKeys</title><p>Pack not found. <a href="/packs/">Back to the pack library</a>.</p>',
          )
          return
        }

        try {
          const template = await readFile(
            resolve(process.cwd(), 'packs/pack.html'),
            'utf8',
          )
          const html = await server.transformIndexHtml(url, template)
          res.statusCode = 200
          res.setHeader('Content-Type', 'text/html')
          res.end(html)
        } catch (error) {
          next(error)
        }
      })
    },
  }
}

// Relative base keeps the static build portable across root domains,
// GitHub Pages project paths, and local previews.
export default defineConfig(({ isSsrBuild }) => ({
  base: './',
  build: isSsrBuild
    ? {}
    : {
        rollupOptions: {
          input: {
            main: 'index.html',
            installationGuide: 'installation-guide.html',
            privacy: 'privacy.html',
            releases: 'releases.html',
            security: 'security.html',
            license: 'license.html',
            packsIndex: 'packs/index.html',
            packTemplate: 'packs/pack.html',
            audioLicenses: 'licenses/audio.html',
            softwareNotices: 'licenses/software.html',
            packSchema: 'docs/pack-schema.html',
          },
        },
      },
  plugins: [react(), tailwindcss(), packPageFallback()],
}))
