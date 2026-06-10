# AGENTS.MD

Guidance for AI coding agents working in this repository.

## Project Snapshot

This is `prxsss-portfolio`, a private Nuxt 4 portfolio site for Phuriphat Kittikun. It is a compact, evidence-first developer portfolio with project pages powered by Nuxt Content.

Primary stack:
- Nuxt 4, Vue 3, TypeScript
- Nuxt Content for project detail markdown
- Nuxt Icon for `lucide:*` and `simple-icons:*`
- Nuxt SEO for metadata helpers
- Plain CSS in Vue single-file components, using OKLCH design tokens
- npm with `package-lock.json`

## Repository Layout

- `app/app.vue`: Nuxt app shell and global CSS tokens/base styles.
- `app/pages/index.vue`: homepage route; delegates to `HomePage`.
- `app/pages/projects/[slug].vue`: dynamic project detail page from the `projects` content collection.
- `app/components/`: Vue components for the portfolio UI.
- `app/data/portfolio.ts`: typed portfolio data for profile, homepage project cards, experience, stack, education, training, and certifications.
- `content/projects/*.md`: Nuxt Content project detail pages.
- `content.config.ts`: Nuxt Content collection schema.
- `public/`: static assets, including resume PDF and project/profile/certification images.
- `DESIGN.md`: design system and product direction. Treat this as the source of truth for visual changes.
- `PRODUCT.md`: product/context notes.
- `.output/`, `.nuxt/`, `dist`, `node_modules/`: generated or dependency output; do not edit manually.

## Commands

Use npm unless the user explicitly asks for another package manager.

- Install dependencies: `npm install`
- Start dev server: `npm run dev`
- Build for production: `npm run build`
- Static generate: `npm run generate`
- Preview production build: `npm run preview`
- Nuxt prepare is run by `postinstall`: `npm run postinstall`

There are currently no dedicated lint, format, or test scripts in `package.json`. For meaningful verification, run at least `npm run build` after code or content-schema changes.

## Development Conventions

- Keep components as Vue SFCs with `<script setup lang="ts">`.
- Prefer existing Nuxt auto-imports and Nuxt aliases such as `~/data/portfolio`.
- Use TypeScript types in `app/data/portfolio.ts` when adding structured portfolio data.
- Keep changes scoped. This is a small portfolio repo, so avoid broad abstractions unless they remove real duplication.
- Do not edit generated directories such as `.nuxt`, `.output`, `dist`, or `node_modules`.
- Do not introduce a new UI framework unless explicitly requested.

## Content Model

Project details live in `content/projects/*.md` and must satisfy the schema in `content.config.ts`.

Required frontmatter:
- `title: string`
- `summary: string`
- `tags: string[]`

Optional frontmatter:
- `repositories: { label: string, url: string }[]`
- `demo: string`

Project cards on the homepage are controlled separately in `app/data/portfolio.ts`. When adding a new project, update both:
- `app/data/portfolio.ts` for homepage/list metadata.
- `content/projects/<slug>.md` for the detail page.

The slug in `app/data/portfolio.ts` should match the markdown filename and route path.

## Design Rules

Follow `DESIGN.md` closely. The current design language is a technical dossier, not a marketing landing page.

Important constraints:
- Keep proof and evidence easy to scan: projects, experience, stack, education, certifications, and contact actions should remain prominent.
- Use the existing OKLCH CSS variables from `app/app.vue`/`HomePage.vue`.
- Keep cards flat with crisp borders, 8px radius for most cards, and 12px for the sticky profile panel.
- Use violet sparingly for actions, active states, icons, project pins, and proof markers.
- Avoid flashy gradients, gradient text, hacker aesthetics, excessive glassmorphism, large hero sections, and low-density personal-site layouts.
- Preserve accessible focus outlines: 3px focus ring with offset.
- Respect `prefers-reduced-motion`.
- Use Nuxt Icon names for icons instead of inline SVGs where possible.

## Styling Patterns

- CSS is currently colocated in Vue SFCs.
- Global tokens/base styles are duplicated in some components; avoid expanding duplication unless refactoring is part of the task.
- Use `text-wrap: balance` for compact headings and `text-wrap: pretty` for prose where appropriate.
- Prefer stable layout constraints: `minmax(0, ...)`, `clamp(...)`, explicit aspect ratios, and responsive media queries.
- Ensure mobile layouts remain readable at narrow widths.

## Accessibility And SEO

- Keep semantic sections with clear `aria-labelledby` relationships.
- Icon-only navigation needs `aria-label`.
- Decorative icons should use `aria-hidden="true"`.
- External links should use `target="_blank"` with `rel="noopener noreferrer"`.
- Update `useSeoMeta` when changing page purpose, title, description, or share imagery.
- Preserve `NuxtRouteAnnouncer` in `app/app.vue`.

## Assets

- Store static assets in `public/`.
- Reference public assets with root-relative URLs such as `/images/...`.
- Optimize for real portfolio evidence: screenshots, GIFs, badges, certificates, and resume assets should stay inspectable.
- Do not replace real project images with generic stock-like imagery.

## Git And Safety

- The worktree may contain user changes. Do not revert or overwrite unrelated edits.
- Check status before making large changes.
- Keep generated artifacts out of manual edits.
- If a change affects UI, verify in a browser when feasible and inspect both desktop and mobile widths.

## Recommended Verification

For most changes:
1. Run `npm run build`.
2. For UI changes, run `npm run dev` and inspect the affected page.
3. For content changes, open the project detail route and confirm frontmatter/schema correctness.
4. Check narrow mobile width for overflow, clipped text, or overlapping fixed navigation.

