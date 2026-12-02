import { createSSRApp } from 'vue'
import { maybeRedirectOnFirstVisit } from '@/composables/useLocale'
import type { PageKey, SiteLocale } from '@/types/site'
import PageRoot from '@/views/PageRoot.vue'

const mountEl = document.getElementById('app')

if (mountEl) {
  const pageKey = (mountEl.dataset.page as PageKey | undefined) ?? 'home'
  const locale = (mountEl.dataset.locale as SiteLocale | undefined) ?? 'en'
  maybeRedirectOnFirstVisit(pageKey, locale)
  createSSRApp(PageRoot, { pageKey, locale }).mount(mountEl)
}
