<template>
  <div class="home-page">
    <!-- Hero -->
    <section class="hero">
      <div class="container hero__grid">
        <div class="hero__copy">
          <img
            class="hero__banner"
            :src="headerBanner"
            :alt="
              locale === 'es'
                ? 'Cabecera gráfica de Counter con icono azul cielo'
                : 'Counter app sky-blue graphic header'
            "
            width="512"
            height="250"
            fetchpriority="high"
          />
          <p class="hero__eyebrow">{{ content.home.eyebrow }}</p>
          <h1 class="hero__title">{{ content.home.h1 }}</h1>
          <p class="hero__subtitle">{{ content.home.subtitle }}</p>

          <div class="hero__actions">
            <StoreButtons
              :play-store-url="APP_LINKS.playStoreUrl"
              :app-store-url="APP_LINKS.appStoreUrl"
              :group-label="content.store.groupLabel"
              :android-label="content.store.androidLabel"
              :ios-label="content.store.iosLabel"
            />
          </div>

          <ul class="hero__trust" :aria-label="content.home.eyebrow">
            <li v-for="item in content.home.trustItems" :key="item" class="hero__trust-item">
              <span class="hero__trust-dot" aria-hidden="true">✓</span>
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>

        <div class="hero__visual">
          <div class="hero__phone-frame">
            <img
              class="hero__screenshot"
              :src="screenshotHome"
              :alt="content.home.heroImageAlt"
              width="1206"
              height="2622"
              fetchpriority="high"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Core Features -->
    <section class="section section--soft" aria-labelledby="features-heading">
      <div class="container">
        <div class="section__header">
          <p class="section__eyebrow">{{ content.home.featuresEyebrow }}</p>
          <h2 id="features-heading" class="section__title">{{ content.home.featuresTitle }}</h2>
          <p class="section__intro">{{ content.home.featuresIntro }}</p>
        </div>

        <div class="features-grid">
          <article v-for="feature in content.home.features" :key="feature.id" class="feature-card">
            <span class="feature-card__badge">{{ feature.badge }}</span>
            <h3 class="feature-card__title">{{ feature.title }}</h3>
            <p class="feature-card__desc">{{ feature.description }}</p>
          </article>
        </div>

        <div class="section__footer-link">
          <a class="btn-outline" :href="featuresUrl">
            {{ content.home.featuresCta }}
          </a>
        </div>
      </div>
    </section>

    <!-- Real-Life Use Cases (Lifestyle Placeholders) -->
    <section class="section" aria-labelledby="lifestyle-heading">
      <div class="container">
        <div class="section__header">
          <p class="section__eyebrow">{{ content.home.lifestyleEyebrow }}</p>
          <h2 id="lifestyle-heading" class="section__title">{{ content.home.lifestyleTitle }}</h2>
          <p class="section__intro">{{ content.home.lifestyleIntro }}</p>
        </div>

        <div class="lifestyle-grid">
          <figure
            v-for="item in content.home.lifestyleImages"
            :key="item.key"
            class="lifestyle-card"
          >
            <img
              class="lifestyle-card__img"
              :src="lifestyleSrcMap[item.key]"
              :alt="item.alt"
              width="700"
              height="391"
              loading="lazy"
              decoding="async"
            />
            <figcaption class="lifestyle-card__caption">{{ item.caption }}</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="section section--soft" aria-labelledby="steps-heading">
      <div class="container">
        <div class="section__header">
          <p class="section__eyebrow">{{ content.home.stepsEyebrow }}</p>
          <h2 id="steps-heading" class="section__title">{{ content.home.stepsTitle }}</h2>
        </div>

        <ol class="steps-grid">
          <li v-for="step in content.home.steps" :key="step.number" class="step-card">
            <span class="step-card__num">{{ step.number }}</span>
            <h3 class="step-card__title">{{ step.title }}</h3>
            <p class="step-card__desc">{{ step.description }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- Promotional Video -->
    <section class="section" aria-labelledby="video-heading">
      <div class="container container--narrow">
        <div class="section__header section__header--centered">
          <p class="section__eyebrow">{{ content.home.videoEyebrow }}</p>
          <h2 id="video-heading" class="section__title">{{ content.home.videoTitle }}</h2>
          <p class="section__intro">{{ content.home.videoIntro }}</p>
        </div>

        <div class="video-frame">
          <iframe
            :src="`https://www.youtube-nocookie.com/embed/${videoId}`"
            :title="content.home.videoTitleAttr"
            loading="lazy"
            allow="
              accelerometer;
              autoplay;
              clipboard-write;
              encrypted-media;
              gyroscope;
              picture-in-picture;
            "
            allowfullscreen
          />
        </div>
      </div>
    </section>

    <!-- FAQ Preview -->
    <section class="section section--soft" aria-labelledby="faq-heading">
      <div class="container container--narrow">
        <div class="section__header section__header--centered">
          <p class="section__eyebrow">{{ content.home.faqEyebrow }}</p>
          <h2 id="faq-heading" class="section__title">{{ content.home.faqTitle }}</h2>
        </div>

        <div class="faq-list">
          <AccordionItem
            v-for="(faq, idx) in content.home.faqs"
            :key="faq.question"
            :question="faq.question"
            :answer="faq.answer"
            :button-id="`home-faq-btn-${idx}`"
            :panel-id="`home-faq-panel-${idx}`"
          />
        </div>

        <div class="section__footer-link">
          <a class="btn-outline" :href="faqUrl">
            {{ content.home.faqCta }}
          </a>
        </div>
      </div>
    </section>

    <!-- Final CTA -->
    <section class="section">
      <div class="container">
        <div class="cta-banner">
          <div class="cta-banner__copy">
            <h2 class="cta-banner__title">{{ content.home.finalCtaTitle }}</h2>
            <p class="cta-banner__body">{{ content.home.finalCtaBody }}</p>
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
import headerBanner from '@/assets/header.png'
import lifestyleEvent from '@/assets/lifestyle-event.jpg'
import lifestyleFitness from '@/assets/lifestyle-fitness.jpg'
import lifestyleInventory from '@/assets/lifestyle-inventory.jpg'
import screenshotHome from '@/assets/screenshot-home.png'
import AccordionItem from '@/components/shared/AccordionItem.vue'
import StoreButtons from '@/components/shared/StoreButtons.vue'
import { PAGE_URLS } from '@/composables/useLocale'
import { APP_LINKS, SITE_CONTENT } from '@/content/site'
import type { SiteLocale } from '@/types/site'

const props = defineProps<{
  locale: SiteLocale
}>()

const content = computed(() => SITE_CONTENT[props.locale])
const lifestyleSrcMap = {
  fitness: lifestyleFitness,
  event: lifestyleEvent,
  inventory: lifestyleInventory,
} as const
const videoId = computed(() =>
  props.locale === 'es' ? APP_LINKS.youtubeEsId : APP_LINKS.youtubeEnId,
)
const featuresUrl = computed(() => PAGE_URLS.features[props.locale])
const faqUrl = computed(() => PAGE_URLS.faq[props.locale])
</script>

<style scoped lang="scss">
.hero {
  padding-block: clamp(2.5rem, 6vw, 4.5rem);
  background: linear-gradient(180deg, #eff6ff 0%, #ffffff 100%);
}

.hero__grid {
  display: grid;
  gap: var(--space-2xl);
  align-items: center;

  @media (min-width: 64rem) {
    grid-template-columns: 1.15fr 0.85fr;
  }
}

.hero__eyebrow {
  display: inline-block;
  padding: 0.375rem 0.875rem;
  border-radius: var(--radius-pill);
  background: var(--color-brand-container);
  color: var(--color-brand-deep);
  font-size: var(--text-label);
  font-weight: 700;
  letter-spacing: 0.02em;
}

.hero__title {
  margin-block-start: var(--space-s);
  font-size: var(--text-display);
  max-inline-size: 18ch;
}

.hero__subtitle {
  margin-block-start: var(--space-m);
  font-size: 1.125rem;
  color: var(--color-ink-muted);
  max-inline-size: 52ch;
}

.hero__actions {
  margin-block-start: var(--space-l);
}

.hero__trust {
  list-style: none;
  padding: 0;
  margin-block-start: var(--space-l);
  display: grid;
  gap: var(--space-2xs) var(--space-m);
  grid-template-columns: 1fr;

  @media (min-width: 36rem) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.hero__trust-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: var(--text-small);
  font-weight: 600;
  color: var(--color-ink);
}

.hero__trust-dot {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  inline-size: 1.375rem;
  block-size: 1.375rem;
  border-radius: var(--radius-pill);
  background: var(--color-secondary-container);
  color: var(--color-secondary-ink);
  font-size: 0.75rem;
  font-weight: 700;
  flex-shrink: 0;
}

.hero__visual {
  display: flex;
  justify-content: center;
}

.hero__phone-frame {
  display: grid;
  gap: var(--space-s);
  inline-size: min(100%, 21rem);
  padding: var(--space-s);
  border-radius: var(--radius-xl);
  background: var(--color-surface);
  border: 1px solid var(--color-border-strong);
  box-shadow: var(--shadow-panel);
}

.hero__banner {
  inline-size: min(100%, 34rem);
  block-size: auto;
  margin-block-end: var(--space-m);
  border-radius: var(--radius-l);
  box-shadow: var(--shadow-card);
  object-fit: cover;
}

.hero__screenshot {
  inline-size: 100%;
  block-size: auto;
  border-radius: var(--radius-l);
}

.section {
  padding-block: var(--section-space);
}

.section--soft {
  background: var(--color-surface-soft);
}

.section__header {
  display: grid;
  gap: var(--space-xs);
  max-inline-size: 42rem;
  margin-block-end: var(--space-xl);
}

.section__header--centered {
  margin-inline: auto;
  text-align: center;
}

.section__eyebrow {
  font-size: var(--text-label);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-brand);
}

.section__title {
  font-size: var(--text-section);
}

.section__intro {
  color: var(--color-ink-muted);
  font-size: 1.0625rem;
}

.section__footer-link {
  margin-block-start: var(--space-xl);
  display: flex;
  justify-content: center;
}

.btn-outline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-block-size: var(--size-control);
  padding: 0.75rem 1.5rem;
  border: 2px solid var(--color-brand);
  border-radius: var(--radius-pill);
  color: var(--color-brand);
  font-weight: 700;
  text-decoration: none;
  transition:
    background-color var(--duration-fast) var(--ease-standard),
    color var(--duration-fast) var(--ease-standard);

  &:hover {
    background: var(--color-brand);
    color: var(--color-brand-contrast);
  }

  &:focus-visible {
    outline: 3px solid var(--color-brand);
    outline-offset: 3px;
  }
}

.features-grid {
  display: grid;
  gap: var(--space-m);
  grid-template-columns: 1fr;

  @media (min-width: 48rem) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 64rem) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.feature-card {
  display: grid;
  align-content: start;
  gap: var(--space-xs);
  padding: var(--space-l);
  border-radius: var(--radius-l);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-card);
}

.feature-card__badge {
  justify-self: start;
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-pill);
  background: var(--color-brand-container);
  color: var(--color-brand-deep);
  font-size: var(--text-label);
  font-weight: 700;
}

.feature-card__title {
  font-size: var(--text-card-title);
}

.feature-card__desc {
  color: var(--color-ink-muted);
  font-size: var(--text-small);
}

.lifestyle-grid {
  display: grid;
  gap: var(--space-m);
  grid-template-columns: 1fr;

  @media (min-width: 48rem) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.lifestyle-card {
  margin: 0;
  overflow: hidden;
  border-radius: var(--radius-l);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-card);
}

.lifestyle-card__img {
  inline-size: 100%;
  block-size: auto;
  aspect-ratio: 700 / 391;
  object-fit: cover;
}

.lifestyle-card__caption {
  padding: var(--space-s) var(--space-m);
  font-size: var(--text-small);
  font-weight: 600;
  color: var(--color-ink);
}

.steps-grid {
  list-style: none;
  padding: 0;
  display: grid;
  gap: var(--space-m);
  grid-template-columns: 1fr;

  @media (min-width: 48rem) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.step-card {
  display: grid;
  align-content: start;
  gap: var(--space-xs);
  padding: var(--space-l);
  border-radius: var(--radius-l);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
}

.step-card__num {
  font-family: var(--font-heading);
  font-size: 2rem;
  font-weight: 700;
  color: var(--color-brand);
}

.step-card__title {
  font-size: var(--text-card-title);
}

.step-card__desc {
  color: var(--color-ink-muted);
  font-size: var(--text-small);
}

.video-frame {
  position: relative;
  inline-size: 100%;
  aspect-ratio: 16 / 9;
  border-radius: var(--radius-l);
  overflow: hidden;
  border: 1px solid var(--color-border-strong);
  box-shadow: var(--shadow-card);
  background: #001944;

  iframe {
    inline-size: 100%;
    block-size: 100%;
    border: 0;
  }
}

.faq-list {
  display: grid;
  gap: var(--space-s);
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
  max-inline-size: 48ch;
}
</style>
