<template>
  <div class="site-shell">
    <a class="skip-link" href="#main-content">
      {{ locale === 'es' ? 'Ir al contenido principal' : 'Skip to main content' }}
    </a>

    <SiteHeader
      :locale="locale"
      :current-page="pageKey"
      :home-url="locale === 'es' ? '/es/' : '/'"
      :nav-label="locale === 'es' ? 'Navegación principal' : 'Main navigation'"
      :language-label="locale === 'es' ? 'Idioma' : 'Language'"
      :open-menu-label="locale === 'es' ? 'Abrir menú' : 'Open menu'"
      :close-menu-label="locale === 'es' ? 'Cerrar menú' : 'Close menu'"
      :nav-items="navItems"
      @change-locale="handleChangeLocale"
    />

    <main id="main-content" class="container page-main">
      <h1>
        {{
          locale === 'es'
            ? 'Counter: App Contador de Clics Gratis con Widgets'
            : 'Counter: Free Tally & Click Counter App with Widgets'
        }}
      </h1>
      <p>
        {{
          locale === 'es'
            ? 'Lleva la cuenta de tus hábitos, entrenamientos, inventario y aforo sin anuncios, sin suscripciones y con widgets interactivos en tu pantalla de inicio.'
            : 'Track habits, workout reps, inventory, and event attendance with zero ads, zero subscriptions, and interactive home screen widgets on iOS and Android.'
        }}
      </p>
      <StoreButtons
        play-store-url="https://play.google.com/store/apps/details?id=com.axislabs.counter"
        app-store-url="https://apps.apple.com/app/id6819355505"
        :group-label="locale === 'es' ? 'Descargar Counter' : 'Download Counter'"
        :android-label="locale === 'es' ? 'Disponible en Google Play' : 'Get it on Google Play'"
        :ios-label="locale === 'es' ? 'Descárgalo en el App Store' : 'Download on the App Store'"
      />
    </main>

    <SiteFooter
      :locale="locale"
      :home-url="locale === 'es' ? '/es/' : '/'"
      :summary="
        locale === 'es'
          ? 'Contador digital de clics y hábitos sin anuncios para iOS y Android.'
          : '100% free, ad-free tally counter and habit tracker for iOS and Android.'
      "
      :product-heading="locale === 'es' ? 'Producto' : 'Product'"
      :product-links="navItems"
      :legal-heading="locale === 'es' ? 'Legal' : 'Legal'"
      :legal-links="legalLinks"
      :support-heading="locale === 'es' ? 'Soporte' : 'Support'"
      support-email="drodriguez.apps@gmail.com"
      buy-me-a-coffee-url="https://buymeacoffee.com/drodriguezz"
      :buy-me-a-coffee-label="locale === 'es' ? 'Invítame a un café' : 'Buy Me a Coffee'"
      :language-label="locale === 'es' ? 'Idioma' : 'Language'"
      :rights-text="locale === 'es' ? 'Todos los derechos reservados.' : 'All rights reserved.'"
      @change-locale="handleChangeLocale"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import '@/styles/base.scss'
import SiteHeader, { type NavItem } from '@/components/layout/SiteHeader.vue'
import SiteFooter, { type FooterLink } from '@/components/layout/SiteFooter.vue'
import StoreButtons from '@/components/shared/StoreButtons.vue'
import type { PageKey, SiteLocale } from '@/types/site'

const props = defineProps<{
  pageKey: PageKey
  locale: SiteLocale
}>()

const navItems = computed<NavItem[]>(() =>
  props.locale === 'es'
    ? [{ key: 'home', label: 'Inicio', href: '/es/' }]
    : [{ key: 'home', label: 'Home', href: '/' }],
)

const legalLinks = computed<FooterLink[]>(() =>
  props.locale === 'es' ? [{ label: 'Inicio', href: '/es/' }] : [{ label: 'Home', href: '/' }],
)

function handleChangeLocale(nextLocale: SiteLocale) {
  if (typeof window !== 'undefined') {
    window.location.assign(nextLocale === 'es' ? '/es/' : '/')
  }
}
</script>

<style scoped lang="scss">
.page-main {
  display: grid;
  gap: var(--space-l);
  padding-block: var(--section-space);
}
</style>
