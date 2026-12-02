<template>
  <article class="legal-page">
    <section class="page-hero">
      <div class="container container--narrow">
        <p class="page-hero__eyebrow">{{ doc.eyebrow }}</p>
        <h1 class="page-hero__title">{{ doc.h1 }}</h1>
        <p class="page-hero__updated">{{ doc.updated }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container container--narrow legal-page__body">
        <p class="legal-page__intro">{{ doc.intro }}</p>

        <section v-for="sec in doc.sections" :key="sec.heading" class="legal-page__section">
          <h2 class="legal-page__heading">{{ sec.heading }}</h2>
          <p v-for="p in sec.paragraphs" :key="p" class="legal-page__p">{{ p }}</p>
          <ul v-if="sec.bullets?.length" class="legal-page__list">
            <li v-for="b in sec.bullets" :key="b">{{ b }}</li>
          </ul>
        </section>
      </div>
    </section>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { SITE_CONTENT } from '@/content/site'
import type { SiteLocale } from '@/types/site'

const props = defineProps<{
  locale: SiteLocale
  kind: 'privacy' | 'terms'
}>()

const doc = computed(() =>
  props.kind === 'privacy'
    ? SITE_CONTENT[props.locale].privacyPage
    : SITE_CONTENT[props.locale].termsPage,
)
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
}

.page-hero__updated {
  margin-block-start: var(--space-xs);
  color: var(--color-ink-muted);
  font-size: var(--text-small);
}

.section {
  padding-block: var(--section-space);
}

.legal-page__body {
  display: grid;
  gap: var(--space-xl);
  max-inline-size: 65ch;
}

.legal-page__intro {
  font-size: 1.0625rem;
  color: var(--color-ink);
}

.legal-page__section {
  display: grid;
  gap: var(--space-xs);
}

.legal-page__heading {
  font-size: var(--text-card-title);
}

.legal-page__p {
  color: var(--color-ink-muted);
}

.legal-page__list {
  padding-inline-start: 1.25rem;
  display: grid;
  gap: var(--space-2xs);
  color: var(--color-ink-muted);
}
</style>
