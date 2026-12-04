import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' keeps asset paths relative, so the built site also works under a sub-path (Posit Connect, phase 7).
// In development /api is forwarded to the FastAPI server (dashboard/api/app.py) on port 8000.
export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    port: Number(process.env.PORT) || 5173,
    proxy: { '/api': { target: process.env.API_TARGET || 'http://127.0.0.1:8000', changeOrigin: true } },
  },
})
