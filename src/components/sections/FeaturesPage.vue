<template>
  <div class="features-page">
    <section class="page-hero">
      <div class="container">
        <p class="page-hero__eyebrow">{{ content.featuresPage.eyebrow }}</p>
        <h1 class="page-hero__title">{{ content.featuresPage.h1 }}</h1>
        <p class="page-hero__intro">{{ content.featuresPage.intro }}</p>
      </div>
    </section>

    <section
      v-for="(group, index) in content.featuresPage.groups"
      :key="group.title"
      class="section"
      :class="{ 'section--soft': index % 2 === 1 }"
    >
      <div class="container feature-row" :class="{ 'feature-row--reverse': index % 2 === 1 }">
        <div class="feature-row__copy">
          <h2 class="feature-row__title">{{ group.title }}</h2>
          <p class="feature-row__desc">{{ group.description }}</p>
          <ul class="feature-row__list">
            <li v-for="bullet in group.bullets" :key="bullet">{{ bullet }}</li>
          </ul>
        </div>
        <div class="feature-row__media">
          <div class="feature-row__phone-frame">
            <img
              class="feature-row__img"
              :src="screenshotMap[group.imageKey]"
              :alt="group.imageAlt"
              width="1206"
              height="2622"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>

    <section class="section section--soft" aria-labelledby="use-cases-heading">
      <div class="container">
        <h2 id="use-cases-heading" class="use-cases__title">
          {{ content.featuresPage.useCasesTitle }}
        </h2>
        <div class="use-cases__grid">
          <article
            v-for="uc in content.featuresPage.useCases"
            :key="uc.title"
            class="use-case-card"
          >
            <h3 class="use-case-card__title">{{ uc.title }}</h3>
            <p class="use-case-card__detail">{{ uc.detail }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="cta-banner">
          <div>
            <h2 class="cta-banner__title">{{ content.featuresPage.ctaTitle }}</h2>
            <p class="cta-banner__body">{{ content.featuresPage.ctaBody }}</p>
          </div>
          <StoreButtons
            :play-store-url="APP_LINKS.playStoreUrl"
            :app-store-url="APP_LINKS.appStoreUrl"
            :group-label="content.store.groupLabel"
            :android-label="content.store.androidLabel"
            :ios-label="content.store.iosLabel"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import screenshotHistory from '@/assets/screenshot-history.png'
import screenshotShare from '@/assets/screenshot-share.png'
import screenshotWidgets from '@/assets/screenshot-widgets.png'
import StoreButtons from '@/components/shared/StoreButtons.vue'
import { APP_LINKS, SITE_CONTENT } from '@/content/site'
import type { SiteLocale } from '@/types/site'

const props = defineProps<{
  locale: SiteLocale
}>()

const content = computed(() => SITE_CONTENT[props.locale])
const screenshotMap = {
  widgets: screenshotWidgets,
  history: screenshotHistory,
  share: screenshotShare,
} as const
</script>

<style scoped lang="scss">
.page-hero {
  padding-block: clamp(2.5rem, 5vw, 4rem);
  background: linear-gradient(180deg, #eff6ff 0%, #ffffff 100%);
}

.page-hero__eyebrow {
  display: inline-block;
  padding: 0.375rem 0.875rem;
  border-radius: var(--radius-pill);
  background: var(--color-brand-container);
  color: var(--color-brand-deep);
  font-size: var(--text-label);
  font-weight: 700;
}

.page-hero__title {
  margin-block-start: var(--space-s);
  font-size: var(--text-display);
  max-inline-size: 22ch;
}

.page-hero__intro {
  margin-block-start: var(--space-s);
  font-size: 1.125rem;
  color: var(--color-ink-muted);
  max-inline-size: 56ch;
}

.section {
  padding-block: var(--section-space);
}

.section--soft {
  background: var(--color-surface-soft);
}

.feature-row {
  display: grid;
  gap: var(--space-xl);
  align-items: center;

  @media (min-width: 48rem) {
    grid-template-columns: 1fr 1fr;
  }
}

.feature-row--reverse .feature-row__copy {
  @media (min-width: 48rem) {
    order: 2;
  }
}

.feature-row__title {
  font-size: var(--text-section);
}

.feature-row__desc {
  margin-block-start: var(--space-s);
  color: var(--color-ink-muted);
  font-size: 1.0625rem;
}

.feature-row__list {
  margin-block-start: var(--space-m);
  padding-inline-start: 1.25rem;
  display: grid;
  gap: var(--space-2xs);
  color: var(--color-ink);
  font-weight: 500;
}

.feature-row__phone-frame {
  inline-size: min(100%, 19rem);
  margin-inline: auto;
  padding: var(--space-xs);
  border-radius: var(--radius-xl);
  background: var(--color-surface);
  border: 1px solid var(--color-border-strong);
  box-shadow: var(--shadow-panel);
}

.feature-row__img {
  inline-size: 100%;
  block-size: auto;
  border-radius: var(--radius-l);
}

.use-cases__title {
  font-size: var(--text-section);
  margin-block-end: var(--space-xl);
}

.use-cases__grid {
  display: grid;
  gap: var(--space-m);
  grid-template-columns: 1fr;

  @media (min-width: 48rem) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 64rem) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.use-case-card {
  padding: var(--space-l);
  border-radius: var(--radius-l);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-card);
}

.use-case-card__title {
  font-size: var(--text-card-title);
}

.use-case-card__detail {
  margin-block-start: var(--space-xs);
  color: var(--color-ink-muted);
  font-size: var(--text-small);
}

.cta-banner {
  display: grid;
  gap: var(--space-l);
  align-items: center;
  padding: clamp(2rem, 4vw, 3.25rem);
  border-radius: var(--radius-xl);
  background: var(--color-brand-deep);
  color: var(--color-brand-contrast);

  @media (min-width: 48rem) {
    grid-template-columns: 1.2fr auto;
  }
}

.cta-banner__title {
  color: var(--color-brand-contrast);
  font-size: var(--text-section);
}

.cta-banner__body {
  margin-block-start: var(--space-xs);
  color: var(--color-contrast-body);
}
</style>
