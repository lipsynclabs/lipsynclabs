import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// lipsynclabs.com is a custom domain, so the site is served from the domain root.
export default defineConfig({
  plugins: [react()],
  base: '/'
})
