<script setup lang="ts">
import { profile } from '~/data/portfolio';
</script>

<template>
  <aside class="profile-card" aria-label="Profile summary">
    <div class="profile-panel">
      <div class="avatar-wrap">
        <img
          class="avatar"
          src="/images/profile/profile.jpg"
          alt="Placeholder avatar for Prxsss Developer"
          width="296"
          height="296"
        />
      </div>

      <div class="identity">
        <h1>{{ profile.name }}</h1>
      </div>

      <dl class="meta-list">
        <div>
          <dt><Icon name="lucide:map-pin" aria-hidden="true" /></dt>
          <dd>{{ profile.location }}</dd>
        </div>
        <div>
          <dt><Icon name="lucide:briefcase-business" aria-hidden="true" /></dt>
          <dd>Open to full-stack, backend, and cloud roles</dd>
        </div>
      </dl>

      <nav class="socials" aria-label="Social links">
        <a
          v-for="social in profile.socials"
          :key="social.label"
          :href="social.href"
        >
          <Icon :name="social.icon" aria-hidden="true" />
          <span class="sr-only">{{ social.label }}</span>
        </a>
      </nav>

      <div class="actions">
        <a class="button primary" :href="`mailto:${profile.email}`"
          >Let's Talk</a
        >
        <a
          class="button secondary"
          :href="profile.resumeUrl"
          download="Phuriphat_Resume.pdf"
        >
          Resume
        </a>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.profile-card {
  position: sticky;
  top: 0;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  padding: clamp(1rem, 2vw, 1.5rem) 0;
  background: transparent;
}

.profile-panel {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: center;
  gap: clamp(1.15rem, 2.2vh, 1.6rem);
  width: min(100%, 344px);
  min-height: min(640px, calc(100vh - 2rem));
  overflow: hidden;
  border-radius: 12px;
  padding: clamp(1rem, 2.2vh, 1.35rem);
  background: var(--color-surface);
}

.avatar-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: clamp(0.35rem, 1vh, 0.75rem);
}

.avatar {
  flex: 0 0 auto;
  width: 296px;
  height: 296px;
  aspect-ratio: 1;
  border: 1px solid var(--color-border);
  border-radius: 50%;
  object-fit: cover;
}

.identity h1 {
  margin: 0;
  color: var(--color-text);
  font-size: clamp(1.45rem, 2.5vw, 1.75rem);
  letter-spacing: 0;
  line-height: 1.15;
  text-align: center;
  text-wrap: balance;
}

.identity p {
  max-width: 28ch;
  margin: 0.45rem auto 0;
  color: var(--color-muted);
  font-size: 0.95rem;
  line-height: 1.5;
  text-align: center;
  text-wrap: pretty;
}

.meta-list {
  display: grid;
  gap: 0.75rem;
  margin: 0;
  color: var(--color-muted);
  font-size: 0.92rem;
}

.meta-list div {
  display: flex;
  justify-content: center;
  gap: 0.55rem;
  align-items: center;
}

.meta-list dt,
.meta-list dd {
  margin: 0;
}

.meta-list :deep(svg) {
  width: 1rem;
  height: 1rem;
  color: var(--color-primary);
}

.actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.8rem;
}

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.5rem;
  border-radius: 8px;
  padding: 0.55rem 0.8rem;
  font-weight: 750;
  text-decoration: none;
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    color 160ms ease;
}

.button.primary {
  background: var(--color-primary);
  color: white;
}

.button.secondary {
  border: 1px solid var(--color-border);
  color: var(--color-text);
}

.button:hover {
  border-color: var(--color-primary);
}

.socials {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 1.15rem;
}

.socials a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.35rem;
  height: 2.35rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  color: var(--color-muted);
  text-decoration: none;
  transition:
    border-color 160ms ease,
    color 160ms ease,
    background-color 160ms ease;
}

.socials a:hover {
  border-color: oklch(0.76 0.07 258);
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.socials :deep(svg) {
  width: 1.05rem;
  height: 1.05rem;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
  padding: 0;
  margin: -1px;
}

@media (max-width: 880px) {
  .profile-card {
    position: static;
    justify-content: center;
    width: auto;
    height: auto;
    overflow: visible;
    padding: 0;
  }

  .profile-panel {
    width: 100%;
    min-height: auto;
  }

  .avatar {
    max-width: 100%;
  }

  .avatar-wrap {
    align-items: center;
  }
}
</style>
