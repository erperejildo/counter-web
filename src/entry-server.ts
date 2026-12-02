import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import type { PageKey, PrerenderRoute, SiteLocale } from '@/types/site'
import PageRoot from '@/views/PageRoot.vue'

export const PRERENDER_ROUTES: PrerenderRoute[] = [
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
]

export async function renderPage(pageKey: PageKey, locale: SiteLocale): Promise<string> {
  const app = createSSRApp(PageRoot, { pageKey, locale })
  return renderToString(app)
}
