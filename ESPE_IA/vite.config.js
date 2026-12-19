import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  base: './',
  plugins: [vue(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        index: fileURLToPath(new URL('./index.html', import.meta.url)),
        biblioteca: fileURLToPath(new URL('./biblioteca.html', import.meta.url)),
        alumni: fileURLToPath(new URL('./alumni.html', import.meta.url)),
      },
    },
  },
  server: {
    port: 5173,
  },
})
