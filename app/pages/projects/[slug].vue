<script setup lang="ts">
const route = useRoute();
const projectPath = computed(() => `/projects/${route.params.slug}`);
const backLink = ref<HTMLElement | null>(null);
const showScrollTop = ref(false);

const { data: project } = await useAsyncData(
  () => `project-${route.params.slug}`,
  () => queryCollection('projects').path(projectPath.value).first(),
);

if (!project.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Project not found',
    fatal: true,
  });
}

const pageTitle = computed(() =>
  project.value ? `${project.value.title} | Phuriphat Kittikun` : 'Project',
);

const repositoryLinks = computed(() => {
  if (!project.value) {
    return [];
  }

  if (project.value.repositories?.length) {
    return project.value.repositories;
  }

  return [];
});

let backLinkObserver: IntersectionObserver | undefined;

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth',
  });
};

onMounted(() => {
  if (!backLink.value) {
    return;
  }

  backLinkObserver = new IntersectionObserver(
    ([entry]) => {
      showScrollTop.value = !entry.isIntersecting;
    },
    { threshold: 0 },
  );

  backLinkObserver.observe(backLink.value);
});

onBeforeUnmount(() => {
  backLinkObserver?.disconnect();
});

useSeoMeta({
  title: pageTitle,
  description: () => project.value?.description,
  ogTitle: pageTitle,
  ogDescription: () => project.value?.description,
  twitterCard: 'summary_large_image',
});
</script>

<template>
  <main v-if="project" class="project-detail-shell">
    <div class="project-detail-layout">
      <div ref="backLink" class="back-link-row">
        <NuxtLink
          class="back-link"
          to="/#projects"
          aria-label="Back to project list"
        >
          <Icon name="lucide:arrow-left" aria-hidden="true" />
          <span>Back to projects</span>
        </NuxtLink>
      </div>

      <article class="project-article">
        <div class="project-body">
          <h1>{{ project.title }}</h1>

          <p class="project-summary">{{ project.summary }}</p>

          <ul class="project-stack" aria-label="Project stack">
            <li v-for="tag in project.tags" :key="tag">{{ tag }}</li>
          </ul>

          <div class="project-actions" aria-label="Project links">
            <a
              v-if="project.demo"
              class="project-action project-demo-link"
              :href="project.demo"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Demo</span>
              <Icon name="lucide:external-link" aria-hidden="true" />
            </a>
            <a
              v-for="repository in repositoryLinks"
              :key="repository.url"
              class="project-action project-repository-link"
              :href="repository.url"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{{ repository.label }}</span>
              <Icon name="lucide:external-link" aria-hidden="true" />
            </a>
          </div>

          <ContentRenderer class="project-content" :value="project" />
        </div>
      </article>

      <button
        v-show="showScrollTop"
        class="scroll-top-button"
        type="button"
        aria-label="Scroll to top"
        @click="scrollToTop"
      >
        <Icon name="lucide:arrow-up" aria-hidden="true" />
      </button>
    </div>
  </main>
</template>

<style scoped>
.project-detail-shell {
  min-height: 100vh;
  background: linear-gradient(
    180deg,
    var(--color-surface) 0,
    var(--color-bg) 18rem
  );
  color: var(--color-text);
}

.project-detail-layout {
  display: grid;
  grid-template-columns: minmax(0, 896px);
  width: min(calc(100% - 2rem), 896px);
  margin: 0 auto;
  padding: clamp(4rem, 9vw, 6rem) 0 clamp(4rem, 8vw, 6rem);
}

.project-article {
  min-width: 0;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-bg);
  overflow: hidden;
}

.back-link,
.project-action {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  width: fit-content;
  color: var(--color-text);
  font-size: 0.9rem;
  font-weight: 750;
  line-height: 1.2;
  text-decoration: none;
  transition:
    transform 160ms ease,
    color 160ms ease;
}

.back-link-row {
  margin: 0 0 0.75rem;
}

.back-link {
  min-height: 2.35rem;
  color: var(--color-muted);
}

.back-link:hover,
.project-action:hover {
  color: var(--color-primary);
  transform: translateY(-1px);
}

.back-link :deep(svg),
.project-action :deep(svg) {
  width: 1rem;
  height: 1rem;
}

.project-body {
  display: grid;
  padding: clamp(1.25rem, 3vw, 2rem);
}

h1 {
  max-width: none;
  margin: 0;
  color: var(--color-text);
  font-size: clamp(1.75rem, 4.4vw, 2.65rem);
  font-weight: 800;
  line-height: 1.06;
  letter-spacing: 0;
  text-wrap: balance;
}

.project-summary {
  max-width: none;
  margin: 0.65rem 0 0;
  color: var(--color-muted);
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.7;
  text-wrap: pretty;
}

.project-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: clamp(0.85rem, 2.5vw, 1.15rem) 0 0;
  padding: 0;
  list-style: none;
}

.project-stack li {
  border: 1px solid oklch(0.86 0.035 258);
  border-radius: 999px;
  padding: 0.28rem 0.68rem;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-size: 0.8rem;
  font-weight: 750;
  line-height: 1.1;
}

.project-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.1rem;
  margin-top: clamp(0.85rem, 2.5vw, 1.15rem);
}

.project-action {
  min-height: 2.35rem;
}

.project-repository-link {
  min-height: auto;
  color: var(--color-text);
  text-decoration: underline;
  text-decoration-color: oklch(0.74 0.055 258);
  text-decoration-thickness: 1px;
  text-underline-offset: 0.24em;
}

.project-repository-link:hover {
  text-decoration-color: currentColor;
}

.project-demo-link {
  border: 1px solid var(--color-primary);
  border-radius: 8px;
  padding: 0.55rem 0.75rem;
  background: var(--color-primary);
  color: var(--color-bg);
}

.project-demo-link:hover {
  color: var(--color-bg);
  background: var(--color-accent);
  border-color: var(--color-accent);
}

.scroll-top-button {
  position: fixed;
  right: max(1rem, env(safe-area-inset-right));
  bottom: max(1rem, env(safe-area-inset-bottom));
  z-index: 20;
  display: inline-grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-bg);
  color: var(--color-text);
  box-shadow: 0 6px 8px oklch(0.18 0.035 255 / 0.06);
  cursor: pointer;
  transition:
    transform 160ms ease,
    color 160ms ease,
    border-color 160ms ease,
    opacity 160ms ease;
}

.scroll-top-button:hover {
  color: var(--color-primary);
  border-color: var(--color-primary);
  transform: translateY(-1px);
}

.scroll-top-button:focus-visible {
  outline: 3px solid var(--color-focus);
  outline-offset: 3px;
}

.scroll-top-button :deep(svg) {
  width: 1.15rem;
  height: 1.15rem;
}

.project-content {
  min-width: 0;
  margin-top: clamp(1.5rem, 4vw, 2.25rem);
}

.project-content :deep(h2) {
  margin: 2rem 0 1rem;
  color: var(--color-text);
  font-size: clamp(1.25rem, 2.4vw, 1.5rem);
  font-weight: 800;
  line-height: 1.18;
  text-wrap: balance;
}

.project-content :deep(h2:first-of-type) {
  margin-top: clamp(1.25rem, 4vw, 1.75rem);
}

.project-content :deep(p),
.project-content :deep(li) {
  color: var(--color-muted);
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.7;
  text-wrap: pretty;
}

.project-content :deep(p) {
  max-width: none;
  margin: 0 0 1.15rem;
}

.project-content :deep(p:has(> img:only-child)) {
  margin: clamp(1.25rem, 4vw, 2rem) 0;
}

.project-content :deep(img) {
  display: block;
  width: 100%;
  max-width: 100%;
  height: auto;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-surface);
  object-fit: contain;
}

.project-content :deep(ul) {
  display: grid;
  gap: 0.45rem;
  max-width: none;
  margin: 0.6rem 0 0;
  padding-left: 1.2rem;
}

@media (max-width: 980px) {
  .project-detail-layout {
    width: min(calc(100% - 2rem), 896px);
  }
}

@media (max-width: 480px) {
  .project-detail-layout {
    width: min(calc(100% - 1rem), 896px);
    padding-top: 1rem;
  }

  .project-article {
    border-radius: 8px;
  }

  .back-link-row {
    margin: 0.75rem 0.75rem 0;
  }

  .scroll-top-button {
    right: max(0.75rem, env(safe-area-inset-right));
    bottom: max(0.75rem, env(safe-area-inset-bottom));
    width: 2.55rem;
    height: 2.55rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .back-link,
  .project-action,
  .scroll-top-button {
    transition-duration: 1ms;
  }
}
</style>
