<template>
  <div
    class="image-placeholder"
    :style="{ aspectRatio: `${width} / ${height}` }"
    role="img"
    :aria-label="`${dimensionsLabel} — ${description}`"
  >
    <div class="image-placeholder__inner">
      <span class="image-placeholder__dimensions">{{ dimensionsLabel }}</span>
      <p class="image-placeholder__description">{{ description }}</p>
      <span v-if="suggestedFile" class="image-placeholder__hint">
        {{ suggestedFile }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  width: number
  height: number
  description: string
  suggestedFile?: string
}>()

const dimensionsLabel = computed(() => `${props.width} × ${props.height} px`)
</script>

<style scoped lang="scss">
.image-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  inline-size: 100%;
  min-block-size: 12rem;
  padding: var(--space-l);
  border-radius: var(--radius-l);
  border: 2px dashed var(--color-border-strong);
  background: var(--color-surface-container);
  color: var(--color-ink);
  text-align: center;
}

.image-placeholder__inner {
  display: grid;
  gap: var(--space-xs);
  justify-items: center;
  max-inline-size: 34ch;
}

.image-placeholder__dimensions {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-pill);
  background: var(--color-brand);
  color: var(--color-brand-contrast);
  font-size: var(--text-label);
  font-weight: 700;
  letter-spacing: 0.02em;
}

.image-placeholder__description {
  font-size: var(--text-small);
  line-height: 1.5;
  color: var(--color-ink);
}

.image-placeholder__hint {
  font-size: var(--text-label);
  color: var(--color-ink-muted);
  font-family: var(--font-mono);
}
</style>
