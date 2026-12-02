import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import type { PageKey, PrerenderRoute, SiteLocale } from '@/types/site'
import PageRoot from '@/views/PageRoot.vue'

export const PRERENDER_ROUTES: PrerenderRoute[] = [
  { key: 'home', locale: 'en', htmlPath: 'index.html', urlPath: '/' },
  { key: 'features', locale: 'en', htmlPath: 'features/index.html', urlPath: '/features/' },
  { key: 'faq', locale: 'en', htmlPath: 'faq/index.html', urlPath: '/faq/' },
  { key: 'home', locale: 'es', htmlPath: 'es/index.html', urlPath: '/es/' },
  { key: 'features', locale: 'es', htmlPath: 'es/funciones/index.html', urlPath: '/es/funciones/' },
  {
    key: 'faq',
    locale: 'es',
    htmlPath: 'es/preguntas-frecuentes/index.html',
    urlPath: '/es/preguntas-frecuentes/',
  },
]

export async function renderPage(pageKey: PageKey, locale: SiteLocale): Promise<string> {
  const app = createSSRApp(PageRoot, { pageKey, locale })
  return renderToString(app)
}
