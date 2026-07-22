import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const apiPort = process.env.PORT ?? '3000'

export default defineConfig({
  base: './',
  server: {
    proxy: {
      '/api': `http://127.0.0.1:${apiPort}`,
    },
  },
  plugins: [
    tailwindcss(),
    react(),
  ],
})
