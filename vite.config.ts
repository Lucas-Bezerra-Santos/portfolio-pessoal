import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        portuguese: 'index.html',
        english: 'en/index.html',
      },
    },
  },
})
