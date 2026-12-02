<template>
  <div class="site-shell">
    <a class="skip-link" href="#main-content">
      {{ content.meta.skipLink }}
    </a>

    <SiteHeader
      :locale="locale"
      :current-page="pageKey"
      :home-url="PAGE_URLS.home[locale]"
      :nav-label="content.meta.navLabel"
      :language-label="content.meta.languageLabel"
      :open-menu-label="content.meta.openMenu"
      :close-menu-label="content.meta.closeMenu"
      :nav-items="navItems"
      @change-locale="handleChangeLocale"
    />

    <main id="main-content">
      <HomeLanding v-if="pageKey === 'home'" :locale="locale" />
      <FeaturesPage v-else-if="pageKey === 'features'" :locale="locale" />
      <FaqPage v-else-if="pageKey === 'faq'" :locale="locale" />
      <LegalPage v-else-if="pageKey === 'privacy'" :locale="locale" kind="privacy" />
      <LegalPage v-else-if="pageKey === 'terms'" :locale="locale" kind="terms" />
    </main>

    <SiteFooter
      :locale="locale"
      :home-url="PAGE_URLS.home[locale]"
      :summary="content.footer.summary"
      :product-heading="content.footer.productHeading"
      :product-links="navItems"
      :legal-heading="content.footer.legalHeading"
      :legal-links="legalLinks"
      :support-heading="content.footer.supportHeading"
      :support-email="APP_LINKS.supportEmail"
      :buy-me-a-coffee-url="APP_LINKS.buyMeACoffeeUrl"
      :buy-me-a-coffee-label="content.footer.buyMeACoffeeLabel"
      :language-label="content.meta.languageLabel"
      :rights-text="content.footer.rightsText"
      @change-locale="handleChangeLocale"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import '@/styles/base.scss'
import SiteHeader, { type NavItem } from '@/components/layout/SiteHeader.vue'
import SiteFooter, { type FooterLink } from '@/components/layout/SiteFooter.vue'
import HomeLanding from '@/components/sections/HomeLanding.vue'
import FeaturesPage from '@/components/sections/FeaturesPage.vue'
import FaqPage from '@/components/sections/FaqPage.vue'
import LegalPage from '@/components/sections/LegalPage.vue'
import { PAGE_URLS, switchLanguage } from '@/composables/useLocale'
import { APP_LINKS, SITE_CONTENT } from '@/content/site'
import type { PageKey, SiteLocale } from '@/types/site'

const props = defineProps<{
  pageKey: PageKey
  locale: SiteLocale
}>()

const content = computed(() => SITE_CONTENT[props.locale])

const navItems = computed<NavItem[]>(() => [
  { key: 'home', label: content.value.nav.home, href: PAGE_URLS.home[props.locale] },
  { key: 'features', label: content.value.nav.features, href: PAGE_URLS.features[props.locale] },
  { key: 'faq', label: content.value.nav.faq, href: PAGE_URLS.faq[props.locale] },
])

const legalLinks = computed<FooterLink[]>(() => [
  { label: content.value.nav.privacy, href: PAGE_URLS.privacy[props.locale] },
  { label: content.value.nav.terms, href: PAGE_URLS.terms[props.locale] },
])

function handleChangeLocale(nextLocale: SiteLocale) {
  switchLanguage(props.pageKey, nextLocale)
}
</script>
