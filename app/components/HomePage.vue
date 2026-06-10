<script setup lang="ts">
import {
  certifications,
  education,
  trainingPrograms,
  projects,
} from '~/data/portfolio';

const navItems = [
  { id: 'home', label: 'Home', icon: 'lucide:home' },
  { id: 'projects', label: 'Projects', icon: 'lucide:folder' },
  { id: 'experience', label: 'Experience', icon: 'lucide:briefcase' },
  { id: 'stack', label: 'Tech stack', icon: 'lucide:code' },
  { id: 'education', label: 'Education', icon: 'lucide:graduation-cap' },
  { id: 'certifications', label: 'Certifications', icon: 'lucide:award' },
];

const activeSection = ref(navItems[0]?.id ?? 'home');

const coreTechnologies = [
  { name: 'TypeScript', icon: 'simple-icons:typescript' },
  { name: 'Vue.js', icon: 'simple-icons:vuedotjs' },
  { name: 'Nuxt', icon: 'simple-icons:nuxtdotjs' },
  { name: 'Tailwind CSS', icon: 'simple-icons:tailwindcss' },
  { name: 'Node.js', icon: 'simple-icons:nodedotjs' },
  { name: 'PostgreSQL', icon: 'simple-icons:postgresql' },
  { name: 'Docker', icon: 'simple-icons:docker' },
];

useSeoMeta({
  title: 'Phuriphat Kittikun | Full Stack Developer',
  description:
    'Portfolio of Phuriphat Kittikun, a full-stack developer and computer science student experienced with TypeScript, Node.js, PostgreSQL, .NET, Spring Boot, and AWS.',
  ogTitle: 'Phuriphat Kittikun | Full Stack Developer',
  ogDescription:
    'Projects, experience, technical stack, certifications, and education for Phuriphat Kittikun.',
  ogImage:
    'https://placehold.co/1200x630/0F172A/FFFFFF?text=Phuriphat+Kittikun',
  twitterCard: 'summary_large_image',
});

onMounted(() => {
  const sectionElements = navItems
    .map((item) => document.getElementById(item.id))
    .filter((section): section is HTMLElement => Boolean(section));

  let frame = 0;

  const updateActiveSection = () => {
    window.cancelAnimationFrame(frame);

    frame = window.requestAnimationFrame(() => {
      const marker = window.innerHeight * 0.38;
      const current = sectionElements.find((section) => {
        const rect = section.getBoundingClientRect();

        return rect.top <= marker && rect.bottom > marker;
      });

      if (current?.id) {
        activeSection.value = current.id;
      }
    });
  };

  updateActiveSection();
  window.addEventListener('scroll', updateActiveSection, { passive: true });
  window.addEventListener('resize', updateActiveSection);

  onBeforeUnmount(() => {
    window.cancelAnimationFrame(frame);
    window.removeEventListener('scroll', updateActiveSection);
    window.removeEventListener('resize', updateActiveSection);
  });
});
</script>

<template>
  <main class="site-shell">
    <div class="portfolio-layout">
      <ProfileCard class="profile-region" />

      <div class="content-region">
        <section
          id="home"
          class="about-bento section-reveal"
          aria-labelledby="about-title"
        >
          <h2 id="about-title" class="sr-only">About</h2>

          <div class="bento-card bento-headline">
            <h3>Learning, Building, and Improving every day</h3>
          </div>

          <article class="bento-card bento-cert">
            <a
              :href="certifications[0]?.badgeLink"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                class="cert-badge"
                src="/images/badges/aws-certified-cloud-practitioner.png"
                alt="AWS Certified Cloud Practitioner badge"
                width="180"
                height="180"
              />
            </a>
            <div>
              <h3>{{ certifications[0]?.title }}</h3>
              <p>{{ certifications[0]?.provider }}</p>
            </div>
            <Icon name="lucide:cloud" aria-hidden="true" />
          </article>

          <article class="bento-card bento-metric">
            <h3>{{ education.gpax }} GPAX</h3>
            <p>First-Class Honours</p>
          </article>

          <article class="bento-card bento-metric">
            <h3>{{ projects.length }} Projects</h3>
            <p>Completed</p>
          </article>

          <article class="bento-card bento-stack">
            <h3>Core Technologies</h3>
            <ul>
              <li v-for="tech in coreTechnologies" :key="tech.name">
                <Icon :name="tech.icon" aria-hidden="true" />
                <span>{{ tech.name }}</span>
              </li>
            </ul>
          </article>
        </section>

        <section
          id="projects"
          class="section-block section-reveal"
          aria-labelledby="projects-title"
        >
          <div class="section-heading">
            <h2 id="projects-title">Projects</h2>
          </div>
          <ProjectGrid />
        </section>

        <section
          id="experience"
          class="section-block section-reveal"
          aria-labelledby="experience-title"
        >
          <div class="section-heading">
            <h2 id="experience-title">Experience</h2>
          </div>
          <ExperienceTimeline />
        </section>

        <section
          id="stack"
          class="section-block section-reveal"
          aria-labelledby="stack-title"
        >
          <div class="section-heading">
            <h2 id="stack-title">Tech Stack</h2>
          </div>
          <TechStackSection />
        </section>

        <section
          id="education"
          class="section-block section-reveal"
          aria-labelledby="education-title"
        >
          <div class="section-heading">
            <h2 id="education-title">Education & Training</h2>
          </div>

          <div class="education-list">
            <div class="education-card">
              <Icon name="lucide:graduation-cap" aria-hidden="true" />
              <div>
                <h3>{{ education.degree }}</h3>
                <p>{{ education.school }}</p>
                <p>{{ education.period }} · GPAX {{ education.gpax }}</p>
              </div>
            </div>

            <article
              v-for="program in trainingPrograms"
              :key="program.title"
              class="education-card"
            >
              <Icon
                :name="program.icon || 'lucide:book-open'"
                aria-hidden="true"
              />
              <div>
                <h3>{{ program.title }}</h3>
                <p>{{ program.provider }} · {{ program.period }}</p>
                <p>{{ program.description }}</p>
              </div>
            </article>
          </div>
        </section>

        <section
          id="certifications"
          class="section-block section-reveal"
          aria-labelledby="certifications-title"
        >
          <div class="section-heading">
            <h2 id="certifications-title">Certifications</h2>
          </div>
          <div class="credential-grid">
            <article
              v-for="item in certifications"
              :key="item.title"
              class="credential-card"
            >
              <img
                v-if="item.image"
                class="credential-image"
                :src="item.image"
                :alt="`${item.title} certificate`"
                loading="lazy"
              />
              <div>
                <h3>{{ item.title }}</h3>
                <p class="provider">{{ item.provider }}</p>
                <p>{{ item.description }}</p>
              </div>
            </article>
          </div>
        </section>
      </div>
    </div>

    <nav class="section-nav" aria-label="Portfolio sections">
      <a
        v-for="item in navItems"
        :key="item.id"
        :href="`#${item.id}`"
        :aria-label="item.label"
        :aria-current="activeSection === item.id ? 'page' : undefined"
        :class="{ 'is-active': activeSection === item.id }"
      >
        <Icon :name="item.icon" aria-hidden="true" />
      </a>
    </nav>
  </main>
</template>

<style>
:root {
  color-scheme: light;
  --color-bg: oklch(1 0 0);
  --color-surface: oklch(0.98 0.008 255);
  --color-surface-strong: oklch(0.21 0.04 255);
  --color-primary: oklch(0.52 0.17 260);
  --color-primary-soft: oklch(0.955 0.03 258);
  --color-accent: oklch(0.575 0.18 258);
  --color-text: oklch(0.18 0.035 255);
  --color-muted: oklch(0.47 0.04 255);
  --color-border: oklch(0.9 0.02 255);
  --color-focus: oklch(0.62 0.18 258);
  --shadow-soft: 0 6px 8px oklch(0.18 0.035 255 / 0.06);
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 0;
}

body {
  margin: 0;
  background: var(--color-bg);
  color: var(--color-text);
  font-family:
    Aptos,
    ui-sans-serif,
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    sans-serif;
  font-size: 16px;
  line-height: 1.5;
}

a {
  color: inherit;
}

a:focus-visible,
button:focus-visible {
  outline: 3px solid var(--color-focus);
  outline-offset: 3px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.site-shell {
  min-height: 100vh;
  overflow: visible;
  background: linear-gradient(180deg, oklch(0.98 0.008 255) 0, white 18rem);
}

.portfolio-layout {
  display: grid;
  grid-template-columns: minmax(0, 40%) minmax(0, 60%);
  gap: 0;
  align-items: start;
  min-height: 100vh;
  width: calc(100% - 2rem);
  margin: 0 auto;
}

.profile-region,
.content-region {
  animation: enter 520ms ease both;
  will-change: opacity, transform;
}

.content-region {
  display: grid;
  gap: 0;
  width: min(100%, 666px);
  min-width: 0;
  margin-left: clamp(1rem, 7vw, 9rem);
  padding: 0;
  animation-delay: 80ms;
}

.content-region > section {
  min-height: 100vh;
  padding-block: clamp(7.5rem, 14vh, 9rem) clamp(3rem, 8vh, 6rem);
  align-content: start;
  scroll-margin-block: 0;
}

.section-nav {
  position: fixed;
  left: 50%;
  top: clamp(1rem, 3vw, 1.5rem);
  z-index: 20;
  display: flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.5rem;
  border: 1px solid oklch(0.86 0.02 255 / 0.8);
  border-radius: 999px;
  background: oklch(0.58 0.01 255 / 0.78);
  box-shadow: 0 8px 18px oklch(0.18 0.035 255 / 0.14);
  transform: translateX(-50%);
}

.section-nav a {
  display: grid;
  place-items: center;
  width: 2.6rem;
  height: 2.6rem;
  border-radius: 999px;
  color: white;
  text-decoration: none;
  transition:
    transform 160ms ease,
    background 160ms ease,
    color 160ms ease;
  will-change: transform;
}

.section-nav a.is-active {
  background: oklch(0.62 0.22 275);
}

.section-nav a:hover {
  transform: translateY(-1px);
  background: oklch(0.95 0.02 258 / 0.24);
}

.section-nav :deep(svg) {
  width: 1.45rem;
  height: 1.45rem;
  stroke-width: 2.1;
}

.section-block {
  display: grid;
  gap: 1rem;
}

.section-heading h2 {
  margin: 0;
  color: var(--color-text);
  font-size: clamp(1.35rem, 2.5vw, 2rem);
  line-height: 1.15;
  letter-spacing: 0;
  text-wrap: balance;
}

.about-bento {
  display: grid;
  grid-template-areas:
    'headline headline headline'
    'cert gpax stack'
    'cert projects stack';
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.95fr) minmax(0, 1fr);
  grid-auto-rows: minmax(106px, auto);
  gap: 0.7rem;
}

.bento-card {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-bg);
  color: var(--color-text);
  transition:
    transform 180ms ease,
    border-color 180ms ease,
    background 180ms ease;
  will-change: transform;
}

.bento-card:hover {
  transform: translateY(-2px);
  border-color: oklch(0.76 0.07 258);
  background: var(--color-surface);
}

.bento-card h3,
.bento-card p {
  margin: 0;
}

.bento-headline {
  grid-area: headline;
  display: grid;
  align-items: center;
  min-height: 112px;
  padding: clamp(1rem, 2.4vw, 1.35rem);
  background: linear-gradient(135deg, var(--color-surface), var(--color-bg));
}

.bento-headline h3 {
  max-width: 100%;
  color: var(--color-text);
  font-size: clamp(1.45rem, 2.15vw, 1.72rem);
  line-height: 1.16;
  text-wrap: balance;
  white-space: nowrap;
}

.bento-cert {
  grid-area: cert;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 320px;
  padding: 1.05rem;
  background: var(--color-surface);
}

.cert-badge {
  display: block;
  width: min(100%, 11.25rem);
  height: auto;
  margin: 0 auto;
  object-fit: contain;
}

.bento-cert h3,
.bento-stack h3 {
  color: var(--color-text);
  font-size: 1.04rem;
  line-height: 1.2;
  text-wrap: balance;
}

.bento-cert p,
.bento-metric p,
.bento-stack li {
  color: var(--color-muted);
  font-size: 0.9rem;
}

.bento-metric,
.bento-stack {
  padding: 1rem;
}

.bento-metric {
  display: grid;
  align-content: center;
  gap: 0.35rem;
  background: var(--color-surface);
}

.bento-metric:nth-of-type(3) {
  grid-area: gpax;
}

.bento-metric:nth-of-type(4) {
  grid-area: projects;
}

.bento-metric h3 {
  max-width: 12ch;
  color: var(--color-text);
  font-size: clamp(1.35rem, 2.7vw, 1.75rem);
  line-height: 1.12;
}

.bento-stack {
  grid-area: stack;
  display: grid;
  gap: 0.8rem;
  align-content: start;
}

.bento-stack ul {
  display: grid;
  gap: 0.55rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.bento-stack li {
  display: flex;
  align-items: center;
  gap: 0.55rem;
}

.bento-stack :deep(svg) {
  width: 1.15rem;
  height: 1.15rem;
  color: var(--color-primary);
}

.education-list,
.credential-grid {
  display: grid;
  gap: 1rem;
}

.credential-grid {
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
}

.education-card,
.credential-card {
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: clamp(1rem, 2.5vw, 1.5rem);
  background: var(--color-bg);
}

.education-card {
  display: grid;
  grid-template-columns: 2.75rem minmax(0, 1fr);
  gap: 1rem;
  align-items: start;
}

.education-card h3,
.education-card p,
.credential-card h3,
.credential-card p {
  margin: 0;
}

.education-card h3 {
  color: var(--color-text);
  font-size: clamp(1.1rem, 2vw, 1.35rem);
  line-height: 1.25;
  text-wrap: balance;
}

.education-card p,
.credential-card p {
  margin-top: 0.4rem;
  color: var(--color-muted);
  line-height: 1.6;
}

.education-card :deep(svg) {
  width: 1.45rem;
  height: 1.45rem;
  color: var(--color-primary);
}

.credential-card {
  display: grid;
  gap: 0.55rem;
  padding: 1rem;
}

.credential-image {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 11;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface);
  object-fit: contain;
}

.credential-card h3 {
  color: var(--color-text);
  font-size: 1rem;
  line-height: 1.3;
}

.credential-card .provider {
  color: var(--color-primary);
  font-size: 0.9rem;
  font-weight: 750;
}

.section-reveal {
  animation: enter 520ms ease both;
  will-change: opacity, transform;
}

@keyframes enter {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 880px) {
  .portfolio-layout {
    display: block;
    height: auto;
  }

  .content-region {
    width: 100%;
    margin: 0;
    height: auto;
    padding-top: clamp(2rem, 8vw, 4rem);
  }

  .content-region > section {
    min-height: auto;
    padding-block: clamp(2rem, 8vw, 4rem);
  }

  .about-bento {
    grid-template-areas:
      'headline headline'
      'cert gpax'
      'cert projects'
      'stack stack';
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .portfolio-layout {
    width: calc(100% - 1rem);
    padding-top: 0.5rem;
  }

  .about-bento {
    grid-template-areas:
      'headline'
      'cert'
      'gpax'
      'projects'
      'stack';
    grid-template-columns: 1fr;
  }

  .bento-headline h3 {
    white-space: normal;
  }

  .section-nav {
    width: calc(100% - 2rem);
    max-width: 22rem;
    justify-content: space-between;
  }

  .section-nav a {
    width: 2.45rem;
    height: 2.45rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 1ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
    will-change: auto !important;
  }
}
</style>
