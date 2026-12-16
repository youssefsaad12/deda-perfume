import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// على GitHub Pages الموقع بيبقى على /deda-perfume/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? process.env.BASE_PATH || '/deda-perfume/' : '/',
}))
