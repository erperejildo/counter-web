import { createSSRApp } from 'vue'
import type { PageKey, SiteLocale } from '@/types/site'
import PageRoot from '@/views/PageRoot.vue'

const mountEl = document.getElementById('app')

if (mountEl) {
  const pageKey = (mountEl.dataset.page as PageKey | undefined) ?? 'home'
  const locale = (mountEl.dataset.locale as SiteLocale | undefined) ?? 'en'
  createSSRApp(PageRoot, { pageKey, locale }).mount(mountEl)
}
