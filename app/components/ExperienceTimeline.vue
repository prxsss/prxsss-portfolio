<script setup lang="ts">
import { experiences } from '~/data/portfolio'
</script>

<template>
  <div class="timeline">
    <article v-for="item in experiences" :key="`${item.role}-${item.company}`" class="timeline-item">
      <div class="timeline-marker" aria-hidden="true" />
      <div class="timeline-content">
        <div class="timeline-head">
          <div>
            <h3>{{ item.role }}</h3>
            <p>{{ item.company }}</p>
          </div>
          <span>{{ item.period }}</span>
        </div>
        <p class="summary">{{ item.summary }}</p>
        <ul>
          <li v-for="point in item.points" :key="point">{{ point }}</li>
        </ul>
      </div>
    </article>
  </div>
</template>

<style scoped>
.timeline {
  display: grid;
  gap: 1rem;
}

.timeline-item {
  position: relative;
  display: grid;
  grid-template-columns: 1.2rem 1fr;
  gap: 0.85rem;
}

.timeline-item::before {
  position: absolute;
  top: 1.35rem;
  bottom: -1rem;
  left: 0.45rem;
  width: 1px;
  background: var(--color-border);
  content: "";
}

.timeline-item:last-child::before {
  display: none;
}

.timeline-marker {
  z-index: 1;
  width: 0.9rem;
  height: 0.9rem;
  margin-top: 0.25rem;
  border: 3px solid var(--color-bg);
  border-radius: 50%;
  background: var(--color-primary);
  outline: 1px solid var(--color-border);
}

.timeline-content {
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 1rem;
  background: var(--color-bg);
}

.timeline-head {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}

h3,
p {
  margin: 0;
}

h3 {
  color: var(--color-text);
  font-size: 1.02rem;
}

.timeline-head p,
.timeline-head span,
.summary,
li {
  color: var(--color-muted);
  line-height: 1.55;
}

.timeline-head span {
  flex: 0 0 auto;
  font-size: 0.86rem;
  font-weight: 750;
}

.summary {
  margin-top: 0.75rem;
}

ul {
  margin: 0.8rem 0 0;
  padding-left: 1.1rem;
}

li + li {
  margin-top: 0.35rem;
}

@media (max-width: 560px) {
  .timeline-head {
    flex-direction: column;
    gap: 0.35rem;
  }
}
</style>
