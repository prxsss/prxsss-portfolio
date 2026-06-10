---
name: prxsss-portfolio
description: Evidence-first developer portfolio with a compact technical dossier rhythm.
colors:
  bg: "oklch(1 0 0)"
  surface: "oklch(0.98 0.008 255)"
  surface-strong: "oklch(0.21 0.04 255)"
  primary: "oklch(0.52 0.17 260)"
  primary-soft: "oklch(0.955 0.03 258)"
  accent: "oklch(0.575 0.18 258)"
  text: "oklch(0.18 0.035 255)"
  muted: "oklch(0.47 0.04 255)"
  border: "oklch(0.9 0.02 255)"
  focus: "oklch(0.62 0.18 258)"
typography:
  display:
    fontFamily: "Aptos, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "clamp(1.45rem, 2.5vw, 1.75rem)"
    fontWeight: 750
    lineHeight: 1.15
    letterSpacing: "0"
  headline:
    fontFamily: "Aptos, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "clamp(1.35rem, 2.5vw, 2rem)"
    fontWeight: 750
    lineHeight: 1.15
    letterSpacing: "0"
  title:
    fontFamily: "Aptos, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 750
    lineHeight: 1.25
  body:
    fontFamily: "Aptos, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Aptos, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 650
    lineHeight: 1.2
rounded:
  sm: "6px"
  md: "8px"
  panel: "12px"
  pill: "999px"
spacing:
  xs: "0.35rem"
  sm: "0.65rem"
  md: "1rem"
  lg: "1.5rem"
  section: "clamp(7.5rem, 14vh, 9rem)"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.bg}"
    rounded: "{rounded.md}"
    padding: "0.55rem 0.8rem"
    height: "2.5rem"
    typography: "{typography.label}"
  button-secondary:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: "0.55rem 0.8rem"
    height: "2.5rem"
    typography: "{typography.label}"
  chip-neutral:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
    padding: "0.25rem 0.65rem"
    typography: "{typography.label}"
  chip-project:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.primary}"
    rounded: "{rounded.pill}"
    padding: "0.2rem 0.5rem"
    typography: "{typography.label}"
  card:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: "1rem"
  profile-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.panel}"
    padding: "clamp(1rem, 2.2vh, 1.35rem)"
---

# Design System: prxsss-portfolio

## 1. Overview

**Creative North Star: "The Technical Dossier"**

This portfolio is a prepared evidence packet, not a personal-brand spectacle. The first impression should be calm, exact, and scan-ready: a sticky identity panel on the left, a compact proof surface on the right, and enough polish to signal care without slowing evaluation.

The visual system is built from cool white surfaces, crisp borders, compact typography, and a restrained violet annotation color. It borrows the useful density of a GitHub profile, then gives it better rhythm, clearer hierarchy, and responsive spacing.

It explicitly rejects generic landing-page theatre: SaaS landing-page hero patterns, flashy gradients, hacker aesthetics, excessive glassmorphism, overdesigned agency styling, and low-density personal sites that hide proof of work behind slogans are prohibited.

**Key Characteristics:**
- Evidence stays close to the viewport: projects, experience, stack, education, certifications, and contact actions are immediately scannable.
- White and cool porcelain surfaces carry the page; violet is used only to mark proof, state, action, and navigation.
- Cards are flat, compact, and bordered. Interaction is a small lift plus border shift, not decorative shadow.
- Type is one system sans stack with weight and scale doing the work.
- Motion is short and functional, with reduced-motion support across transitions and page entrance animation.

## 2. Colors

The palette is cool, technical, and sparse. Violet acts like annotation ink on a clean document surface.

### Primary

- **Repository Violet** (`primary`): The main annotation color for primary actions, active markers, icons, project pins, and high-value metadata. Its scarcity is part of the voice.
- **Soft Review Violet** (`primary-soft`): A quiet tint for project badges and social hover states where the UI needs emphasis without feeling promotional.

### Secondary

- **Active Link Violet** (`accent`): A slightly brighter violet for focus-adjacent active states and places that need more energy than the primary token.

### Neutral

- **Clean Page White** (`bg`): The default body, card, and content-panel background.
- **Cool Porcelain Surface** (`surface`): The profile panel, bento emphasis cards, badges, and the top page wash.
- **Deep Ink** (`text`): Primary text, headings, names, and labels that carry proof.
- **Measured Slate** (`muted`): Secondary body text, metadata, descriptions, and timeline details. It must stay readable, not decorative.
- **Cool Hairline** (`border`): The structural separator for cards, avatar, badges, credentials, and timeline panels.
- **Focus Violet** (`focus`): Keyboard focus outline only, always visible and offset.

### Named Rules

**The Annotation Rule.** Violet marks action, status, navigation, and proof. Never spread it across large decorative backgrounds.

**The White Surface Rule.** If a section feels empty, improve density, grouping, or copy before adding more color.

## 3. Typography

**Display Font:** Aptos with ui-sans-serif and system fallbacks  
**Body Font:** Aptos with ui-sans-serif and system fallbacks  
**Label/Mono Font:** No mono family is part of this visual system.

**Character:** The type voice is plainspoken, technical, and careful. One sans stack keeps the page from becoming theatrical; hierarchy comes from weight, density, spacing, and line length.

### Hierarchy

- **Display** (750, `clamp(1.45rem, 2.5vw, 1.75rem)`, 1.15): Profile name and strongest identity text only.
- **Headline** (750, `clamp(1.35rem, 2.5vw, 2rem)`, 1.15): Section titles and bento headline copy.
- **Title** (750, `1rem`, 1.25): Project names, timeline roles, stack group names, and card-level headings.
- **Body** (400, `1rem`, 1.5): Default readable copy. Long prose should stay under 72ch and use `text-wrap: pretty`.
- **Label** (650-750, `0.74rem` to `0.92rem`, 1.1-1.2): Chips, badges, metadata, dates, nav affordances, and action labels.

### Named Rules

**The No-Costume Rule.** Do not add monospace just to signal developer credibility. The project evidence already does that.

**The Compact Proof Rule.** Keep card and panel headings compact. Oversized hero type is forbidden unless the page is redesigned around a true hero.

## 4. Elevation

The system is flat by default. Depth comes from borders, tonal surfaces, sticky positioning, and small transform feedback. Shadows are reserved for floating navigation, where separation from scrolling content is functional.

### Shadow Vocabulary

- **Soft Nav Shadow** (`0 6px 8px oklch(0.18 0.035 255 / 0.06)`): Low ambient shadow for rare floating elements.
- **Fixed Nav Shadow** (`0 8px 18px oklch(0.18 0.035 255 / 0.14)`): The fixed section nav shadow that separates the pill from the top wash.

### Named Rules

**The Flat-By-Default Rule.** Cards rest on one crisp border. Hover may lift by 2px and shift border color, but decorative card shadows are prohibited.

## 5. Components

### Buttons

- **Shape:** Compact rectangles with gently curved corners (8px).
- **Primary:** Repository Violet background, white text, 2.5rem minimum height, 750-weight label, and balanced horizontal padding (`0.55rem 0.8rem`).
- **Hover / Focus:** Hover changes border color to Repository Violet. Focus uses a 3px Focus Violet outline with a 3px offset.
- **Secondary:** Clean Page White background, Cool Hairline border, Deep Ink text. Same geometry as primary, quieter color.

### Chips

- **Style:** Pill shape (`999px`), compact padding, label-weight type, and a crisp border.
- **State:** Skill chips stay neutral with Cool Porcelain Surface and Deep Ink. Project category chips use Soft Review Violet with Repository Violet text and a violet-tinted border.

### Cards / Containers

- **Corner Style:** Most cards use 8px radius. The sticky profile panel uses 12px radius because it anchors the whole page.
- **Background:** Default cards use Clean Page White. Profile and bento emphasis cards use Cool Porcelain Surface.
- **Shadow Strategy:** Flat at rest. Hover uses a 2px translate and border-color change only.
- **Border:** One Cool Hairline border on cards, timeline panels, badges, avatar, and credential images.
- **Internal Padding:** Dense project cards use `0.85rem 0.95rem`; standard panels use `1rem`; larger content panels use `clamp(1rem, 2.5vw, 1.5rem)`.

### Inputs / Fields

No form fields currently ship. If added, they must follow button geometry: 8px radius, Clean Page White background, Cool Hairline border, Deep Ink text, readable placeholder text, and a 3px Focus Violet focus outline.

### Navigation

The section navigation is a fixed pill centered at the top of the viewport. It uses icon-only links with white icons, a translucent cool neutral background, a saturated violet active state, and square icon buttons (`2.6rem` desktop, `2.45rem` mobile). Keep labels in `aria-label`; visible nav text would change the information density.

### Signature Component: Sticky Profile Panel

The profile panel is the identity anchor. It is sticky on desktop, uses a 296px circular avatar, centered identity text, compact metadata rows, social icon buttons, and two equal-width actions. On mobile it becomes the first full-width block.

### Signature Component: Proof Bento

The opening bento block is the fast-scan proof area. It combines headline, AWS badge, GPAX, project count, and core technologies in a compact grid. Keep it factual; do not turn it into a hero-metric marketing module.

### Signature Component: Timeline

The timeline uses a 1px Cool Hairline rail, violet circular markers, and bordered content panels. It is work evidence, not a decorative process diagram.

## 6. Do's and Don'ts

### Do:

- **Do** keep proof before biography: projects, credentials, experience, stack, education, and contact actions should stay easy to scan.
- **Do** use Repository Violet for active navigation, icons, category chips, pins, and primary actions only.
- **Do** preserve 8px card geometry, 12px profile-panel geometry, and pill chips.
- **Do** keep cards flat at rest with one crisp border and no decorative ambient shadow.
- **Do** maintain visible keyboard focus with a 3px Focus Violet outline and 3px offset.
- **Do** respect reduced motion by shortening animation and transition duration to 1ms.
- **Do** keep mobile flow simple: profile first, then the evidence-rich content column.

### Don't:

- **Don't** use SaaS landing-page hero patterns.
- **Don't** use flashy gradients.
- **Don't** use hacker aesthetics.
- **Don't** use excessive glassmorphism.
- **Don't** use overdesigned agency styling.
- **Don't** use low-density personal website layouts that hide proof of work behind slogans.
- **Don't** add repeated tiny uppercase tracked section eyebrows.
- **Don't** use border-left or border-right accent stripes wider than 1px on cards, list items, callouts, or alerts.
- **Don't** use gradient text.
- **Don't** pair 1px bordered cards with soft shadows above 8px blur.
