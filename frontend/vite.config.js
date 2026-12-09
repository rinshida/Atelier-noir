import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// In development, requests to /api are forwarded to the Express backend.
// This avoids CORS problems while you work locally.
export default defineConfig({
  plugins: [react()],
  build: { assetsInlineLimit: 0 },   // never turn images into inline text; keep every frame a real file
  server: { port: 5173, proxy: { '/api': 'http://localhost:5000' } },
})
