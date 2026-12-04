import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' makes the build work both at the GitHub Pages path (/tim.robot.projects/)
// and at the root of the FastAPI server.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    port: 5173,
    // In development, /api goes to the FastAPI server (uvicorn on port 8000).
    proxy: { '/api': 'http://127.0.0.1:8000' },
  },
  build: {
    chunkSizeWarningLimit: 900,
  },
})
