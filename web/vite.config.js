import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
  ],
  build: {
    rolldownOptions: {
      input: {
        portfolio: resolve(import.meta.dirname, 'index.html'),
        church: resolve(import.meta.dirname, 'church/index.html'),
      },
    },
  },
  server: {
    port: 5173,
    host: true,
  }
})

