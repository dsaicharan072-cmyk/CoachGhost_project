import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/CoachGhost_project/',
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/scout': 'http://localhost:8000',
      '/history': 'http://localhost:8000',
      '/opponents': 'http://localhost:8000',
    }
  }
})
