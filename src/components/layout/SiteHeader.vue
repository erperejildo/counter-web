<template>
  <header class="site-header">
    <div class="container site-header__inner">
      <a class="site-header__brand" :href="homeUrl">
        <img
          class="site-header__logo"
          :src="appIcon"
          alt=""
          aria-hidden="true"
          width="36"
          height="36"
        />
        <span class="site-header__name">Counter</span>
      </a>

      <nav class="site-header__nav" :aria-label="navLabel">
        <a
          v-for="item in navItems"
          :key="item.href"
          class="site-header__link"
          :href="item.href"
          :aria-current="item.key === currentPage ? 'page' : undefined"
        >
          {{ item.label }}
        </a>
      </nav>

      <div class="site-header__actions">
        <LanguageSwitcher
          :locale="locale"
          :label="languageLabel"
          select-id="header-lang-select"
          @change="emit('changeLocale', $event)"
        />

        <button
          type="button"
          class="site-header__menu-btn"
          :aria-expanded="menuOpen"
          aria-controls="mobile-nav-drawer"
          :aria-label="menuOpen ? closeMenuLabel : openMenuLabel"
          @click="menuOpen = !menuOpen"
        >
          <span class="site-header__menu-icon" aria-hidden="true">
            {{ menuOpen ? '✕' : '☰' }}
          </span>
        </button>
      </div>
    </div>

    <div
      v-if="menuOpen"
      id="mobile-nav-drawer"
      class="site-header__drawer"
      @keydown.esc="menuOpen = false"
    >
      <nav class="container site-header__drawer-nav" :aria-label="navLabel">
        <a
          v-for="item in navItems"
          :key="`mobile-${item.href}`"
          class="site-header__drawer-link"
          :href="item.href"
          :aria-current="item.key === currentPage ? 'page' : undefined"
          @click="menuOpen = false"
        >
          {{ item.label }}
        </a>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import appIcon from '@/assets/icon.jpeg'
import LanguageSwitcher from '@/components/layout/LanguageSwitcher.vue'
import type { PageKey, SiteLocale } from '@/types/site'

export interface NavItem {
  key: PageKey
  label: string
  href: string
}

defineProps<{
  locale: SiteLocale
  currentPage: PageKey
  homeUrl: string
  navLabel: string
  languageLabel: string
  openMenuLabel: string
  closeMenuLabel: string
  navItems: NavItem[]
}>()

const emit = defineEmits<{
  changeLocale: [nextLocale: SiteLocale]
}>()

const menuOpen = ref(false)
</script>

<style scoped lang="scss">
.site-header {
  position: sticky;
  inset-block-start: 0;
  z-index: 50;
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--color-border);
}

.site-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-s);
  min-block-size: 4.5rem;
}

.site-header__brand {
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  min-block-size: var(--size-control);
  text-decoration: none;
  font-family: var(--font-brand);
  font-size: 1.375rem;
  font-weight: 700;
  color: var(--color-ink);

  &:focus-visible {
    outline: 3px solid var(--color-brand);
    outline-offset: 3px;
    border-radius: var(--radius-xs);
  }
}

.site-header__logo {
  inline-size: 2.25rem;
  block-size: 2.25rem;
  border-radius: var(--radius-xs);
  object-fit: cover;
}

.site-header__nav {
  display: none;
  align-items: center;
  gap: var(--space-xs);

  @media (min-width: 48rem) {
    display: flex;
  }
}

.site-header__link {
  display: inline-flex;
  align-items: center;
  min-block-size: var(--size-control);
  padding: 0.5rem 0.875rem;
  border-radius: var(--radius-pill);
  font-size: var(--text-small);
  font-weight: 600;
  color: var(--color-ink-muted);
  text-decoration: none;
  transition:
    color var(--duration-fast) var(--ease-standard),
    background-color var(--duration-fast) var(--ease-standard);

  &:hover {
    color: var(--color-brand);
    background: var(--color-brand-tint-soft);
  }

  &[aria-current='page'] {
    color: var(--color-brand-deep);
    background: var(--color-brand-container);
  }

  &:focus-visible {
    outline: 3px solid var(--color-brand);
    outline-offset: 2px;
  }
}

.site-header__actions {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
}

.site-header__menu-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-inline-size: var(--size-control);
  min-block-size: var(--size-control);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-s);
  background: var(--color-surface);
  color: var(--color-ink);
  cursor: pointer;

  @media (min-width: 48rem) {
    display: none;
  }

  &:focus-visible {
    outline: 3px solid var(--color-brand);
    outline-offset: 2px;
  }
}

.site-header__menu-icon {
  font-size: 1.125rem;
  line-height: 1;
}

.site-header__drawer {
  border-top: 1px solid var(--color-border);
  background: var(--color-surface);
  padding-block: var(--space-s);

  @media (min-width: 48rem) {
    display: none;
  }
}

.site-header__drawer-nav {
  display: grid;
  gap: var(--space-3xs);
}

.site-header__drawer-link {
  display: flex;
  align-items: center;
  min-block-size: var(--size-control);
  padding: 0.625rem 0.875rem;
  border-radius: var(--radius-s);
  font-weight: 600;
  color: var(--color-ink);
  text-decoration: none;

  &[aria-current='page'] {
    background: var(--color-brand-container);
    color: var(--color-brand-deep);
  }

  &:focus-visible {
    outline: 3px solid var(--color-brand);
    outline-offset: 2px;
  }
}
</style>
