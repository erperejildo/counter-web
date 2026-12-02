import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  detectBrowserLocale,
  maybeRedirectOnFirstVisit,
  normalizeBrowserLocale,
  PAGE_TITLES,
  PAGE_URLS,
  switchLanguage,
} from '@/composables/useLocale'
import { SITE_CONTENT } from '@/content/site'

describe('Locale routing & bilingual content', () => {
  const storage = new Map<string, string>()

  beforeEach(() => {
    storage.clear()
    Object.defineProperty(window, 'localStorage', {
      value: {
        getItem: (key: string) => storage.get(key) ?? null,
        setItem: (key: string, value: string) => {
          storage.set(key, value)
        },
        removeItem: (key: string) => {
          storage.delete(key)
        },
        clear: () => storage.clear(),
      },
      writable: true,
    })
  })

  it('normalizes Spanish variants to es and defaults others to en', () => {
    expect(normalizeBrowserLocale('es')).toBe('es')
    expect(normalizeBrowserLocale('es-ES')).toBe('es')
    expect(normalizeBrowserLocale('es_MX')).toBe('es')
    expect(normalizeBrowserLocale('en-US')).toBe('en')
    expect(normalizeBrowserLocale('fr-FR')).toBe('en')
    expect(normalizeBrowserLocale(undefined)).toBe('en')
  })

  it('detects Spanish browser language when present', () => {
    vi.spyOn(navigator, 'languages', 'get').mockReturnValue(['es-ES', 'en-US'])
    expect(detectBrowserLocale()).toBe('es')

    vi.spyOn(navigator, 'languages', 'get').mockReturnValue(['de-DE', 'en-GB'])
    expect(detectBrowserLocale()).toBe('en')
  })

  it('maps every page to distinct EN and ES URLs and titles', () => {
    for (const key of Object.keys(PAGE_URLS) as Array<keyof typeof PAGE_URLS>) {
      expect(PAGE_URLS[key].en).not.toBe(PAGE_URLS[key].es)
      expect(PAGE_URLS[key].es.startsWith('/es/')).toBe(true)
      expect(PAGE_TITLES[key].en.length).toBeGreaterThan(10)
      expect(PAGE_TITLES[key].es.length).toBeGreaterThan(10)
    }
  })

  it('has complete EN and ES content structures', () => {
    expect(SITE_CONTENT.en.home.features.length).toBe(SITE_CONTENT.es.home.features.length)
    expect(SITE_CONTENT.en.faqPage.items.length).toBe(SITE_CONTENT.es.faqPage.items.length)
    expect(SITE_CONTENT.en.privacyPage.sections.length).toBe(
      SITE_CONTENT.es.privacyPage.sections.length,
    )
    expect(SITE_CONTENT.en.termsPage.sections.length).toBe(
      SITE_CONTENT.es.termsPage.sections.length,
    )
  })

  it('persists manual language switch in localStorage and updates document metadata', () => {
    const assignSpy = vi.fn()
    Object.defineProperty(window, 'location', {
      value: { pathname: '/', assign: assignSpy, replace: vi.fn() },
      writable: true,
    })

    switchLanguage('features', 'es')
    expect(window.localStorage.getItem('counter-site-locale')).toBe('es')
    expect(document.documentElement.lang).toBe('es-ES')
    expect(document.title).toBe(PAGE_TITLES.features.es)
    expect(assignSpy).toHaveBeenCalledWith('/es/funciones/')
  })

  it('skips auto-redirect if user already chose a locale', () => {
    window.localStorage.setItem('counter-site-locale', 'en')
    const replaceSpy = vi.fn()
    Object.defineProperty(window, 'location', {
      value: { pathname: '/', assign: vi.fn(), replace: replaceSpy },
      writable: true,
    })
    vi.spyOn(navigator, 'languages', 'get').mockReturnValue(['es-ES'])

    maybeRedirectOnFirstVisit('home', 'en')
    expect(replaceSpy).not.toHaveBeenCalled()
  })
})
