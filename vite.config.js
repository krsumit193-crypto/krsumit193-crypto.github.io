import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// This is a user site (krsumit193-crypto.github.io), so assets live at the root.
export default defineConfig({
  plugins: [react()],
  base: '/',
})
