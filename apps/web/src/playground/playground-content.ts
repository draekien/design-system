import type { Segment } from "./getting-started-content.ts"

export const overviewIntro: ReadonlyArray<Segment> = [
  "Try each lockup in every state, at phone to desktop widths, with a mouse or touch, in your own theme. Read the ",
  { kind: "page", label: "rules", to: "/playground/rules" },
  " every component follows.",
]

export const registryIntro: ReadonlyArray<Segment> = [
  "Install ",
  { kind: "page", label: "tokens", to: "/playground/tokens" },
  " once before your first component. ",
  { kind: "page", label: "Getting started", to: "/playground/getting-started" },
  " covers every step. Hooks hold behaviour, and install with or without the components.",
]

export const featuredStates = "Loaded, loading, partial, error, no permission"

export const featuredData = "Sample records, or random records"

export const themeIntro =
  "Pick a seed colour, a mood, a hover tint and a radius, pick a colour for any token, or paste the CSS variables from your app's `globals.css`, to see every component in your theme. This whole site uses it until you reset it. It is stored in this browser."

export const themeTokensNote =
  "Values are the default theme's. A value you change replaces the one the seed, mood and hover tint derive."
