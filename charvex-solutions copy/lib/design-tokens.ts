// ============================================================
// CHARVEX GLOBAL — DESIGN TOKENS
// Centralized design system tokens
// ============================================================

export const colors = {
  // Backgrounds
  bgPrimary: "#F7F5F0",
  bgSecondary: "#EFEBE3",
  bgWhite: "#FFFFFF",
  bgCream: "#FAF8F3",
  bgSand: "#E8DFD1",
  bgAccentLight: "#F2E5DB",

  // Text
  textPrimary: "#252421",
  textSecondary: "#74716B",
  textCharcoal: "#30302C",
  textWhite: "#FFFFFF",

  // Accent
  accentOrange: "#C87549",
  accentOrangeLight: "#E7B18D",
  accentTerracotta: "#B96948",

  // Borders
  border: "#E3DED5",
  borderLight: "#EDE8E0",
} as const

export const typography = {
  fontHeading: "var(--font-space-grotesk)",
  fontBody: "var(--font-inter)",
  fontEmphasis: "var(--font-dm-sans)",

  // Font sizes (rem)
  heroDisplay: "clamp(3rem, 8vw, 7rem)",
  displayLg: "clamp(2.5rem, 6vw, 5.5rem)",
  displayMd: "clamp(2rem, 4.5vw, 4rem)",
  h1: "clamp(1.75rem, 3.5vw, 3rem)",
  h2: "clamp(1.5rem, 3vw, 2.5rem)",
  h3: "clamp(1.25rem, 2.5vw, 2rem)",
  h4: "clamp(1.125rem, 2vw, 1.5rem)",
  bodyLg: "1.25rem",
  body: "1rem",
  bodySm: "0.875rem",
  caption: "0.75rem",
  eyebrow: "0.75rem",
  nav: "0.9375rem",
  button: "0.9375rem",
} as const

export const spacing = {
  // Section padding
  sectionY: "clamp(5rem, 10vw, 10rem)",
  sectionYSm: "clamp(3rem, 6vw, 6rem)",
  sectionX: "clamp(1.25rem, 5vw, 5rem)",

  // Container max widths
  containerMax: "1400px",
  containerWide: "1200px",
  containerNarrow: "800px",

  // Component
  cardPad: "clamp(1.5rem, 3vw, 2.5rem)",
  gap: "clamp(1rem, 2vw, 2rem)",
  gapLg: "clamp(2rem, 4vw, 4rem)",
} as const

export const motion = {
  // Durations
  durationFast: 0.3,
  durationBase: 0.6,
  durationSlow: 0.9,
  durationVerySlow: 1.2,

  // Easing
  ease: [0.25, 0.46, 0.45, 0.94] as const,
  easeOut: [0.0, 0.0, 0.2, 1.0] as const,
  easeInOut: [0.4, 0.0, 0.2, 1.0] as const,
  spring: { type: "spring", stiffness: 300, damping: 30 },
  springSmooth: { type: "spring", stiffness: 200, damping: 25 },

  // Stagger
  staggerFast: 0.05,
  staggerBase: 0.1,
  staggerSlow: 0.15,

  // Presets
  fadeUp: {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  slideLeft: {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0 },
  },
  slideRight: {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0 },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 },
  },
} as const

export const breakpoints = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
} as const
