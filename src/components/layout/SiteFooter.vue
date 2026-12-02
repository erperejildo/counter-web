<template>
  <footer class="site-footer">
    <div class="container site-footer__grid">
      <div class="site-footer__brand-col">
        <a class="site-footer__brand" :href="homeUrl">
          <img
            class="site-footer__logo"
            :src="appIcon"
            alt=""
            aria-hidden="true"
            width="36"
            height="36"
          />
          <span>Counter</span>
        </a>
        <p class="site-footer__summary">{{ summary }}</p>
      </div>

      <div class="site-footer__col">
        <h2 class="site-footer__heading">{{ productHeading }}</h2>
        <ul class="site-footer__list">
          <li v-for="item in productLinks" :key="item.href">
            <a class="site-footer__link" :href="item.href">{{ item.label }}</a>
          </li>
        </ul>
      </div>

      <div class="site-footer__col">
        <h2 class="site-footer__heading">{{ legalHeading }}</h2>
        <ul class="site-footer__list">
          <li v-for="item in legalLinks" :key="item.href">
            <a class="site-footer__link" :href="item.href">{{ item.label }}</a>
          </li>
        </ul>
      </div>

      <div class="site-footer__col">
        <h2 class="site-footer__heading">{{ supportHeading }}</h2>
        <ul class="site-footer__list">
          <li>
            <a class="site-footer__link" :href="`mailto:${supportEmail}`">{{ supportEmail }}</a>
          </li>
          <li>
            <a
              class="site-footer__link"
              :href="buyMeACoffeeUrl"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ buyMeACoffeeLabel }}
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="container site-footer__bottom">
      <p class="site-footer__copyright">© {{ year }} Axis Lab — {{ rightsText }}</p>
      <LanguageSwitcher
        :locale="locale"
        :label="languageLabel"
        select-id="footer-lang-select"
        @change="emit('changeLocale', $event)"
      />
    </div>
  </footer>
</template>

<script setup lang="ts">
import appIcon from '@/assets/icon.jpeg'
import LanguageSwitcher from '@/components/layout/LanguageSwitcher.vue'
import type { SiteLocale } from '@/types/site'

export interface FooterLink {
  label: string
  href: string
}

defineProps<{
  locale: SiteLocale
  homeUrl: string
  summary: string
  productHeading: string
  productLinks: FooterLink[]
  legalHeading: string
  legalLinks: FooterLink[]
  supportHeading: string
  supportEmail: string
  buyMeACoffeeUrl: string
  buyMeACoffeeLabel: string
  languageLabel: string
  rightsText: string
}>()

const emit = defineEmits<{
  changeLocale: [nextLocale: SiteLocale]
}>()

const year = new Date().getFullYear()
</script>

<style scoped lang="scss">
.site-footer {
  border-top: 1px solid var(--color-border);
  background: var(--color-surface-soft);
  padding-block: var(--space-3xl) var(--space-xl);
}

.site-footer__grid {
  display: grid;
  gap: var(--space-xl);
  grid-template-columns: 1fr;

  @media (min-width: 48rem) {
    grid-template-columns: 1.5fr 1fr 1fr 1fr;
  }
}

.site-footer__brand {
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  font-family: var(--font-brand);
  font-size: 1.25rem;
  font-weight: 700;
  text-decoration: none;
  color: var(--color-ink);
}

.site-footer__logo {
  inline-size: 2.25rem;
  block-size: 2.25rem;
  border-radius: var(--radius-xs);
}

.site-footer__summary {
  margin-block-start: var(--space-s);
  max-inline-size: 32ch;
  color: var(--color-ink-muted);
  font-size: var(--text-small);
}

.site-footer__heading {
  font-size: var(--text-small);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-ink);
  margin-block-end: var(--space-xs);
}

.site-footer__list {
  list-style: none;
  padding: 0;
  display: grid;
  gap: 0.25rem;
}

.site-footer__link {
  display: inline-flex;
  align-items: center;
  min-block-size: 44px;
  color: var(--color-ink-muted);
  font-size: var(--text-small);
  text-decoration: none;

  &:hover {
    color: var(--color-brand);
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 3px solid var(--color-brand);
    outline-offset: 2px;
    border-radius: var(--radius-xs);
  }
}

.site-footer__bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-s);
  margin-block-start: var(--space-2xl);
  padding-block-start: var(--space-l);
  border-top: 1px solid var(--color-border);
}

.site-footer__copyright {
  color: var(--color-ink-muted);
  font-size: var(--text-small);
}
</style>
