import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Static build for a claude.ai artifact: relative paths, no Cloudflare worker.
export default defineConfig({
  plugins: [react()],
  base: './',
  define: { 'import.meta.env.VITE_MEMORY_ROUTER': '"1"' },
  build: { outDir: 'dist-artifact', minify: false, modulePreload: false, rollupOptions: { output: { entryFileNames: 'app.js', assetFileNames: '[name][extname]' } } },
})
