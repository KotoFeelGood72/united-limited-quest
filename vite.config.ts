import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

export default defineConfig({
  plugins: [vue(), vueDevTools()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    proxy: {
      '/messenger': {
        target: 'http://localhost:3209',
        changeOrigin: true,
        secure: false,
        ws: true,
      },
      '/network-check': {
        target: 'https://www.google.com',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/network-check/, ''),
      },
    },
  },
})
