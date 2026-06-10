<template>
  <NuxtRouteAnnouncer />
  <NuxtPage />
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
</style>
