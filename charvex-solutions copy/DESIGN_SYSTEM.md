# CHARVEX GLOBAL — DESIGN SYSTEM

Centralized visual language, design tokens, layout primitives, and motion choreography for the **Charvex Global LLP** web platform.

---

## 1. Creative Direction
- **Theme**: Modern Light Technology — combining the engineering clarity of an international technology company with the editorial poise of a digital studio.
- **Principles**:
  - Warm neutral lightness over sterile white or heavy dark templates.
  - Confident, oversized typography paired with generous architectural whitespace.
  - Burnt orange used sparingly as a deliberate beacon for actions, key highlights, and interactive cues.
  - Intentional, unhurried motion choreography without scroll-jacking.

---

## 2. Colour Palette

| Token | Hex | Role |
|---|---|---|
| `--bg-primary` | `#F7F5F0` | Primary warm ivory canvas |
| `--bg-secondary` | `#EFEBE3` | Alternating warm stone surface |
| `--bg-white` | `#FFFFFF` | Elevated cards, form surfaces, clean focal containers |
| `--bg-cream` | `#FAF8F3` | Scrolled navbar & subtle elevated panels |
| `--bg-sand` | `#E8DFD1` | Warm highlight panels & structural accents |
| `--bg-accent-light` | `#F2E5DB` | Soft terracotta tint for Afravex / spotlight sections |
| `--text-primary` | `#252421` | Primary ink charcoal for headings & high-contrast text |
| `--text-secondary` | `#74716B` | Warm muted stone for body copy & descriptions |
| `--text-charcoal` | `#30302C` | Deep charcoal for closing CTA & footer anchors |
| `--accent-orange` | `#C87549` | Primary brand accent (interactive states, eyebrows, primary emphasis) |
| `--accent-orange-light` | `#E7B18D` | Soft orange highlight gradients & subtle accents |
| `--accent-terracotta` | `#B96948` | Deep terracotta hover & active states |
| `--border-color` | `#E3DED5` | Fine 1px structural dividers & card hairlines |

---

## 3. Typography System

Self-hosted via `@fontsource/space-grotesk`, `@fontsource/inter`, and `@fontsource/dm-sans` in `app/layout.tsx` and mapped to CSS variables in `app/globals.css`:

- **Headings & Display**: `Space Grotesk` (`--font-space-grotesk`) — expressive, geometric, tight tracking (`-0.02em` to `-0.03em`).
- **Body Copy**: `Inter` (`--font-inter`) — crisp legibility with comfortable line-height (`1.7`–`1.75`).
- **Editorial Emphasis**: `DM Sans` (`--font-dm-sans`) — occasional editorial sub-copy and UI emphasis.

### Fluid Scale
- **Hero Display** (`.text-hero`): `clamp(2.75rem, 7.2vw, 6.5rem)`, line-height `1.0`, weight `700/800`.
- **Display Large** (`.text-display`): `clamp(2.25rem, 5vw, 4.75rem)`, line-height `1.06`.
- **Section Heading** (`.text-section-heading`): `clamp(1.75rem, 3.5vw, 3.25rem)`, line-height `1.14`.
- **Body Large** (`.text-body-lg`): `clamp(1rem, 1.4vw, 1.2rem)`, line-height `1.75`.
- **Eyebrow** (`.text-eyebrow`): `0.75rem` / `11px–12px`, uppercase, tracking `0.15em`, `#C87549`.

---

## 4. Spacing & Layout Primitives

Located in `lib/design-tokens.ts` and `app/globals.css` (`components/ui-primitives.tsx`):

- `.container-main`: `max-width: 1400px`, responsive horizontal padding `clamp(1.25rem, 5vw, 5rem)`.
- `.container-wide`: `max-width: 1200px`.
- `.container-narrow`: `max-width: 800px`.
- `.section-py`: `clamp(4.5rem, 9vw, 9rem)` vertical rhythm.
- `.section-py-sm`: `clamp(3rem, 6vw, 5.5rem)` vertical rhythm.
- Reusable JSX primitives: `SectionContainer`, `SectionHeading`, `ScrollReveal`, `AnimatedHeading`, `SplitReveal`, `ImageMaskReveal`, `MagneticButton`.

---

## 5. Component Architecture

- `components/preloader.tsx` — Branded Charvex progress preloader with smooth exit.
- `components/custom-cursor.tsx` — Desktop-only `requestAnimationFrame` circular cursor with central dot, trailing ring, and contextual states (`VIEW`, `DRAG`, `EXPLORE`, `button`, `link`). Automatically disabled on touch devices and when `prefers-reduced-motion` is enabled.
- `components/navbar.tsx` — Transparent-to-ivory floating header with animated underline, active route detection, and full-screen mobile navigation drawer.
- `components/page-transition.tsx` — Route transition wrapper for smooth editorial entry.
- `components/hero-section.tsx` — Cinematic hero with word-by-word reveal, mouse-responsive interactive 3D-inspired geometric visual, and scroll indicator.
- `components/brand-sections.tsx` — `BrandIntroduction`, `AfravexSpotlight` (interactive module switcher), `WhyCharvex`, and `LeadershipSection`.
- `components/services-overview.tsx` & `components/services-hero.tsx` — Interactive bento capabilities showcase and multi-layout detailed service compositions.
- `components/projects-carousel.tsx` & `components/projects-hero.tsx` — Alternating editorial showcases, category filter, and interactive project detail modal.
- `components/journey-timeline.tsx` — Horizontal desktop / vertical mobile animated timeline.
- `components/testimonials-carousel.tsx` — Verified client quote carousel with drag/button navigation.
- `components/careers-sections.tsx` — Culture pillars, interactive role modal, application workflow, and Internships bridge.
- `components/contact-hero.tsx` & `components/contact-form.tsx` — Validated React Hook Form + Zod contact experience wired to `/api/contact`.
- `components/footer.tsx` & `components/floating-contact.tsx` — Multi-column editorial footer and floating WhatsApp/Email launcher.

---

## 6. Motion & Accessibility Principles

- **Centralized Motion Presets**: Defined in `lib/design-tokens.ts` (`ease: [0.25, 0.46, 0.45, 0.94]`).
- **Reduced Motion**: Global CSS media query `@media (prefers-reduced-motion: reduce)` plus Framer Motion `<MotionConfig reducedMotion="user">` / component checks ensure animations gracefully minimize for users requesting reduced motion.
- **Responsive Breakpoints**:
  - Mobile: `< 640px` (single column, touch controls, custom cursor disabled).
  - Tablet: `640px – 1023px` (balanced 2-column grids, adjusted typography clamp).
  - Desktop: `>= 1024px` (full editorial asymmetric splits, horizontal timeline, 3D hero visual, custom circular cursor).

---

## 7. Design Token Locations

- `lib/design-tokens.ts` — Programmatic TypeScript color, typography, spacing, breakpoint, and Framer Motion presets.
- `app/globals.css` — CSS custom properties, `@theme inline` Tailwind v4 mappings, typography classes, button tokens, and keyframe utilities.
- `lib/company-data.ts` — Single source of truth for verified company information, services, projects, leadership, testimonials, milestones, and careers.
