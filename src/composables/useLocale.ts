import type { PageKey, SiteLocale } from '@/types/site'

const STORAGE_KEY = 'counter-site-locale'

export const PAGE_URLS: Record<PageKey, Record<SiteLocale, string>> = {
  home: { en: '/', es: '/es/' },
  features: { en: '/features/', es: '/es/funciones/' },
  faq: { en: '/faq/', es: '/es/preguntas-frecuentes/' },
  privacy: { en: '/privacy-policy/', es: '/es/politica-de-privacidad/' },
  terms: { en: '/terms-of-service/', es: '/es/terminos-de-uso/' },
}

export const DOCUMENT_LANG: Record<SiteLocale, string> = {
  en: 'en',
  es: 'es-ES',
}

export const PAGE_TITLES: Record<PageKey, Record<SiteLocale, string>> = {
  home: {
    en: 'Counter | Free Tally & Click Counter App with Widgets',
    es: 'Counter | App Contador de Clics Gratis con Widgets',
  },
  features: {
    en: 'Features & Widgets | Counter App',
    es: 'Funciones y Widgets | App Counter',
  },
  faq: {
    en: 'FAQ & Guide | Counter App',
    es: 'Preguntas Frecuentes y Guía | App Counter',
  },
  privacy: {
    en: 'Privacy Policy | Counter by Axis Lab',
    es: 'Política de Privacidad | Counter de Axis Lab',
  },
  terms: {
    en: 'Terms of Service | Counter by Axis Lab',
    es: 'Términos de Uso | Counter de Axis Lab',
  },
}

const BOT_USER_AGENT_RE =
  /bot|crawl|spider|slurp|google|bing|duckduck|yandex|baidu|lighthouse|pagespeed/i

export function normalizeBrowserLocale(value: string | null | undefined): SiteLocale {
  if (!value) return 'en'
  const normalized = value.toLowerCase().replace(/_/g, '-')
  return normalized === 'es' || normalized.startsWith('es-') ? 'es' : 'en'
}

export function detectBrowserLocale(): SiteLocale {
  if (typeof navigator === 'undefined') return 'en'
  const candidates = navigator.languages?.length ? navigator.languages : [navigator.language]
  for (const candidate of candidates) {
    if (normalizeBrowserLocale(candidate) === 'es') {
      return 'es'
    }
  }
  return 'en'
}

export function maybeRedirectOnFirstVisit(currentPage: PageKey, currentLocale: SiteLocale): void {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return
  if (BOT_USER_AGENT_RE.test(navigator.userAgent)) return

  let stored: string | null = null
  try {
    stored = window.localStorage.getItem(STORAGE_KEY)
  } catch {
    stored = null
  }

  if (stored === 'en' || stored === 'es') return

  const browserLocale = detectBrowserLocale()
  if (browserLocale !== currentLocale) {
    window.location.replace(PAGE_URLS[currentPage][browserLocale])
  }
}

export function switchLanguage(currentPage: PageKey, nextLocale: SiteLocale): void {
  if (typeof window === 'undefined') return

  try {
    window.localStorage.setItem(STORAGE_KEY, nextLocale)
  } catch {
    // Ignore storage quota or private-browsing errors
  }

  document.documentElement.lang = DOCUMENT_LANG[nextLocale]
  document.title = PAGE_TITLES[currentPage][nextLocale]

  const targetUrl = PAGE_URLS[currentPage][nextLocale]
  if (window.location.pathname !== targetUrl) {
    window.location.assign(targetUrl)
  }
}
