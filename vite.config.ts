import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base — шлях на GitHub Pages: https://<user>.github.io/job-board/
// (для збірки і для локального перегляду збірки через `npm run preview`)
export default defineConfig(({ command, isPreview }) => ({
  plugins: [react()],
  base: command === 'build' || isPreview ? '/job-board/' : '/',
}))
