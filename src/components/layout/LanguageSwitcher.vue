<template>
  <div class="lang-switcher">
    <label class="sr-only" :for="selectId">{{ label }}</label>
    <select
      :id="selectId"
      class="lang-switcher__select"
      :value="locale"
      :aria-label="label"
      @change="onChange"
    >
      <option value="en">EN</option>
      <option value="es">ES</option>
    </select>
  </div>
</template>

<script setup lang="ts">
import type { SiteLocale } from '@/types/site'

const props = defineProps<{
  locale: SiteLocale
  label: string
  selectId?: string
}>()

const emit = defineEmits<{
  change: [nextLocale: SiteLocale]
}>()

function onChange(event: Event) {
  const target = event.target as HTMLSelectElement
  const nextLocale: SiteLocale = target.value === 'es' ? 'es' : 'en'
  if (nextLocale !== props.locale) {
    emit('change', nextLocale)
  }
}
</script>

<style scoped lang="scss">
.lang-switcher__select {
  min-block-size: var(--size-control);
  min-inline-size: 4rem;
  padding: 0.375rem 0.75rem;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-s);
  background: var(--color-surface);
  color: var(--color-ink);
  font-family: var(--font-body);
  font-size: var(--text-small);
  font-weight: 600;
  cursor: pointer;

  &:focus-visible {
    outline: 3px solid var(--color-brand);
    outline-offset: 2px;
  }
}
</style>
