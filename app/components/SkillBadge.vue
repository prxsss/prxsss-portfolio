<template>
  <span class="skill-badge">
    <slot />
  </span>
</template>

<style scoped>
.skill-badge {
  display: inline-flex;
  align-items: center;
  min-height: 1.75rem;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  padding: 0.25rem 0.65rem;
  background: var(--color-surface);
  color: var(--color-text);
  font-size: 0.82rem;
  font-weight: 650;
  line-height: 1.2;
}
</style>
