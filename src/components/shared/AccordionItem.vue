<template>
  <div class="accordion-item">
    <h3 class="accordion-item__heading">
      <button
        :id="buttonId"
        type="button"
        class="accordion-item__trigger"
        :aria-expanded="isOpen"
        :aria-controls="panelId"
        @click="isOpen = !isOpen"
      >
        <span>{{ question }}</span>
        <span class="accordion-item__icon" aria-hidden="true">{{ isOpen ? '−' : '+' }}</span>
      </button>
    </h3>
    <div
      v-show="isOpen"
      :id="panelId"
      class="accordion-item__panel"
      role="region"
      :aria-labelledby="buttonId"
    >
      <p>{{ answer }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
  question: string
  answer: string
  buttonId: string
  panelId: string
}>()

const isOpen = ref(false)
</script>

<style scoped lang="scss">
.accordion-item {
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-m);
  background: var(--color-surface);
  overflow: hidden;
}

.accordion-item__heading {
  margin: 0;
  font-size: 1.0625rem;
}

.accordion-item__trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-s);
  inline-size: 100%;
  min-block-size: 3.5rem;
  padding: var(--space-s) var(--space-m);
  border: 0;
  background: transparent;
  color: var(--color-ink);
  font-family: var(--font-heading);
  font-size: 1.0625rem;
  font-weight: 700;
  text-align: start;
  cursor: pointer;

  &:hover {
    background: var(--color-surface-soft);
  }

  &:focus-visible {
    outline: 3px solid var(--color-brand);
    outline-offset: -3px;
  }
}

.accordion-item__icon {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  inline-size: 1.75rem;
  block-size: 1.75rem;
  border-radius: var(--radius-pill);
  background: var(--color-brand-container);
  color: var(--color-brand-deep);
  font-weight: 700;
}

.accordion-item__panel {
  padding: 0 var(--space-m) var(--space-m);
  color: var(--color-ink-muted);
  font-size: var(--text-body);
  line-height: var(--line-body);
}
</style>
