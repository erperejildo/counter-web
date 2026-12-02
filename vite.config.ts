import { resolve } from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

export const PAGE_ROUTES = [
  { key: 'home', locale: 'en', htmlPath: 'index.html', urlPath: '/' },
  { key: 'home', locale: 'es', htmlPath: 'es/index.html', urlPath: '/es/' },
] as const

export default defineConfig({
  base: '/',
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        PAGE_ROUTES.map((route) => [
          `${route.locale}_${route.key}`,
          resolve(__dirname, route.htmlPath),
        ]),
      ),
    },
  },
})
