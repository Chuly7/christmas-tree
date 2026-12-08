import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const fixSubpathAssets = (): Plugin => ({
  name: 'fix-subpath-assets',
  enforce: 'pre',
  transform(code, id) {
    if (!id.replace(/\\/g, '/').endsWith('/src/App.tsx')) return null
    return {
      code: code
        .replaceAll('/photos/', './photos/')
        .replace(/<Environment[^>]*\/>/g, ''),
      map: null,
    }
  },
})

export default defineConfig({
  plugins: [react(), fixSubpathAssets()],
  base: './',
})

