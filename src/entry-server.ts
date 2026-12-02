import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import type { PageKey, PrerenderRoute, SiteLocale } from '@/types/site'
import PageRoot from '@/views/PageRoot.vue'

export const PRERENDER_ROUTES: PrerenderRoute[] = [
  { key: 'home', locale: 'en', htmlPath: 'index.html', urlPath: '/' },
  { key: 'home', locale: 'es', htmlPath: 'es/index.html', urlPath: '/es/' },
]

export async function renderPage(pageKey: PageKey, locale: SiteLocale): Promise<string> {
  const app = createSSRApp(PageRoot, { pageKey, locale })
  return renderToString(app)
}
