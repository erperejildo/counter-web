<template>
  <div class="site-shell">
    <a class="skip-link" href="#main-content">
      {{ locale === 'es' ? 'Ir al contenido principal' : 'Skip to main content' }}
    </a>
    <header>
      <nav :aria-label="locale === 'es' ? 'Navegación principal' : 'Main navigation'">
        <a href="/">{{ locale === 'es' ? 'Inicio' : 'Home' }}</a>
        <a href="/es/">ES</a>
      </nav>
    </header>
    <main id="main-content">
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
    </main>
    <footer>
      <p>Axis Lab</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import type { PageKey, SiteLocale } from '@/types/site'

defineProps<{
  pageKey: PageKey
  locale: SiteLocale
}>()
</script>
