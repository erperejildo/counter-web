import { resolve } from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

export const PAGE_ROUTES = [
  { key: 'home', locale: 'en', htmlPath: 'index.html', urlPath: '/' },
  { key: 'features', locale: 'en', htmlPath: 'features/index.html', urlPath: '/features/' },
  { key: 'faq', locale: 'en', htmlPath: 'faq/index.html', urlPath: '/faq/' },
  {
    key: 'privacy',
    locale: 'en',
    htmlPath: 'privacy-policy/index.html',
    urlPath: '/privacy-policy/',
  },
  {
    key: 'terms',
    locale: 'en',
    htmlPath: 'terms-of-service/index.html',
    urlPath: '/terms-of-service/',
  },
  { key: 'home', locale: 'es', htmlPath: 'es/index.html', urlPath: '/es/' },
  { key: 'features', locale: 'es', htmlPath: 'es/funciones/index.html', urlPath: '/es/funciones/' },
  {
    key: 'faq',
    locale: 'es',
    htmlPath: 'es/preguntas-frecuentes/index.html',
    urlPath: '/es/preguntas-frecuentes/',
  },
  {
    key: 'privacy',
    locale: 'es',
    htmlPath: 'es/politica-de-privacidad/index.html',
    urlPath: '/es/politica-de-privacidad/',
  },
  {
    key: 'terms',
    locale: 'es',
    htmlPath: 'es/terminos-de-uso/index.html',
    urlPath: '/es/terminos-de-uso/',
  },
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
