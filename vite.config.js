import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Replace 'Protofillo' with your exact GitHub repo name (case-sensitive)
  base: '/Protofillo/',
})
