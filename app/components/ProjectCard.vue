<script setup lang="ts">
import type { Project } from '~/data/portfolio'

defineProps<{
  project: Project
}>()
</script>

<template>
  <NuxtLink
    class="project-card"
    :class="{ 'is-pinned': project.pinned }"
    :to="`/projects/${project.slug}`"
  >
    <span v-if="project.pinned" class="project-pin-corner">
      <Icon name="lucide:pin" aria-hidden="true" class="project-pin-icon" />
      <span class="sr-only">Pinned project</span>
    </span>
    <div class="project-body">
      <div class="project-header">
        <h3>{{ project.title }}</h3>
        <div class="project-badges" aria-label="Project categories">
          <span v-for="type in project.categories" :key="type">
            {{ type }}
          </span>
        </div>
      </div>
      <p>{{ project.summary }}</p>
    </div>
  </NuxtLink>
</template>

<style scoped>
.project-card {
  position: relative;
  display: block;
  min-width: 0;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-bg);
  color: inherit;
  text-decoration: none;
  transition: transform 180ms ease, border-color 180ms ease;
  will-change: transform;
}

.project-card:hover {
  transform: translateY(-2px);
  border-color: oklch(0.760 0.070 258);
}

.project-pin-corner {
  position: absolute;
  left: -1px;
  top: -1px;
  z-index: 1;
  width: 2.35rem;
  height: 2.35rem;
  overflow: hidden;
  border-top-left-radius: 8px;
  color: white;
  pointer-events: none;
}

.project-pin-corner::before {
  position: absolute;
  inset: 0;
  background: var(--color-primary);
  clip-path: polygon(0 0, 100% 0, 0 100%);
  content: '';
}

.project-pin-icon {
  position: absolute;
  left: 0.32rem;
  top: 0.31rem;
  width: 0.78rem;
  height: 0.78rem;
  stroke-width: 2.4;
  transform: rotate(-18deg);
}

.project-body {
  display: grid;
  gap: 0.45rem;
  padding: 0.85rem 0.95rem;
}

.project-header {
  display: flex;
  gap: 0.65rem;
  align-items: center;
  justify-content: space-between;
  min-width: 0;
}

h3 {
  margin: 0;
  color: var(--color-text);
  font-size: 1rem;
  line-height: 1.25;
}

.project-badges {
  display: flex;
  flex: 0 0 auto;
  flex-wrap: wrap;
  gap: 0.35rem;
  justify-content: flex-end;
}

.project-badges span {
  border: 1px solid oklch(0.86 0.035 258);
  border-radius: 999px;
  padding: 0.2rem 0.5rem;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-size: 0.74rem;
  font-weight: 750;
  line-height: 1.1;
}

p {
  margin: 0;
  color: var(--color-muted);
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  /* Standard property for compatibility */
  line-clamp: 2;
  -webkit-line-clamp: 2;
  font-size: 0.9rem;
  line-height: 1.45;
  text-wrap: pretty;
}

@media (max-width: 560px) {
  .project-header {
    align-items: flex-start;
    flex-direction: column;
    gap: 0.5rem;
  }

  .project-badges {
    justify-content: flex-start;
  }
}

@media (prefers-reduced-motion: reduce) {
  .project-card {
    will-change: auto;
  }
}
</style>
