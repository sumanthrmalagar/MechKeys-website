import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Relative base keeps the static build portable across root domains,
// GitHub Pages project paths, and local previews.
export default defineConfig(({ isSsrBuild }) => ({
  base: './',
  // The SSR build resolves import.meta.env.BASE_URL to "/" even with a
  // relative base, so prerendered asset URLs use this shared constant.
  define: {
    __ASSET_BASE__: JSON.stringify('./'),
  },
  build: isSsrBuild
    ? {}
    : {
        rollupOptions: {
          input: {
            main: 'index.html',
            installationGuide: 'installation-guide.html',
          },
        },
      },
  plugins: [react(), tailwindcss()],
}))
