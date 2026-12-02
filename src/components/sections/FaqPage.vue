<template>
  <div class="faq-page">
    <section class="page-hero">
      <div class="container container--narrow">
        <p class="page-hero__eyebrow">{{ content.faqPage.eyebrow }}</p>
        <h1 class="page-hero__title">{{ content.faqPage.h1 }}</h1>
        <p class="page-hero__intro">{{ content.faqPage.intro }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container container--narrow faq-page__list">
        <AccordionItem
          v-for="(item, idx) in content.faqPage.items"
          :key="item.question"
          :question="item.question"
          :answer="item.answer"
          :button-id="`faq-page-btn-${idx}`"
          :panel-id="`faq-page-panel-${idx}`"
        />
      </div>
    </section>

    <section class="section section--soft">
      <div class="container container--narrow support-box">
        <h2 class="support-box__title">{{ content.faqPage.supportTitle }}</h2>
        <p class="support-box__body">{{ content.faqPage.supportBody }}</p>
        <a class="support-box__link" :href="`mailto:${APP_LINKS.supportEmail}`">
          {{ APP_LINKS.supportEmail }}
        </a>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import AccordionItem from '@/components/shared/AccordionItem.vue'
import { APP_LINKS, SITE_CONTENT } from '@/content/site'
import type { SiteLocale } from '@/types/site'

const props = defineProps<{
  locale: SiteLocale
}>()

const content = computed(() => SITE_CONTENT[props.locale])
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

.page-hero__intro {
  margin-block-start: var(--space-s);
  font-size: 1.125rem;
  color: var(--color-ink-muted);
}

.section {
  padding-block: var(--section-space);
}

.section--soft {
  background: var(--color-surface-soft);
}

.faq-page__list {
  display: grid;
  gap: var(--space-s);
}

.support-box {
  display: grid;
  gap: var(--space-xs);
  justify-items: start;
  padding: var(--space-xl);
  border-radius: var(--radius-l);
  background: var(--color-surface);
  border: 1px solid var(--color-border-strong);
}

.support-box__title {
  font-size: var(--text-card-title);
}

.support-box__body {
  color: var(--color-ink-muted);
}

.support-box__link {
  display: inline-flex;
  align-items: center;
  min-block-size: 44px;
  font-weight: 700;
  color: var(--color-brand);
  text-decoration: underline;
}
</style>
