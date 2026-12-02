export type SiteLocale = 'en' | 'es'

export type PageKey = 'home' | 'features' | 'faq' | 'privacy' | 'terms'

export interface PrerenderRoute {
  key: PageKey
  locale: SiteLocale
  htmlPath: string
  urlPath: string
}
