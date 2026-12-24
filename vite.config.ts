import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

// GitHub Pages has no SPA fallback, so direct visits to /about etc. return 404.
// Write a copy of index.html for each route in App.tsx. Keep this list in sync.
const routes = ['about', 'services', 'expertise', 'publications', 'fees', 'contact']

const staticRoutes = () => ({
  name: 'static-routes',
  apply: 'build' as const,
  closeBundle() {
    const index = resolve('dist', 'index.html')
    for (const route of routes) {
      mkdirSync(resolve('dist', route), { recursive: true })
      copyFileSync(index, resolve('dist', `${route}.html`))
      copyFileSync(index, resolve('dist', route, 'index.html'))
    }
    copyFileSync(index, resolve('dist', '404.html'))
  },
})

export default defineConfig({
  plugins: [react(), staticRoutes()],
  base: '/',
  server: {
    port: 3000
  }
})
