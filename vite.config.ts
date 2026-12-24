import { readdir } from 'node:fs/promises'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const projectDirectory = new URL('./src/content/projects/', import.meta.url)

const staticRoutes: Plugin = {
  name: 'static-routes',
  apply: 'build',
  enforce: 'post',
  generateBundle: {
    order: 'post',
    async handler(_options, bundle) {
      const index = bundle['index.html']
      if (!index || index.type !== 'asset') this.error('Missing built index.html')

      // GitHub Pages needs an HTML file for each directly visited route.
      const projects = await readdir(projectDirectory, { withFileTypes: true })
      const projectPages = projects
        .filter((file) => file.isFile() && file.name.endsWith('.md'))
        .map((file) => `projects/${file.name.slice(0, -3)}/index.html`)

      for (const fileName of ['404.html', 'gallery/index.html', 'projects/index.html', ...projectPages]) {
        this.emitFile({ type: 'asset', fileName, source: index.source })
      }
    },
  },
}

export default defineConfig({ plugins: [react(), staticRoutes] })
