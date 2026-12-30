import registry from "@workspace/registry/registry.json" with { type: "json" }
import { tokensItemName } from "./registry-items.ts"

export const seedDescription =
  "Set one colour and every accent and its text follow it; a mood tints the neutrals with it, and a harmony tints secondary buttons and hovered and selected states with a hue 30° away. A data-theme, data-mood or data-harmony attribute themes only the element it is on."

export const seedCss = `:root {
  --seed: oklch(0.6 0.15 240);
}`

export const seedMarkup = `<main data-mood="tinted" data-harmony="analogous-next">
  <aside data-theme="nord" data-mood="vivid">{children}</aside>
</main>`

export const scales = Object.entries(
  registry.items.find((item) => item.name === tokensItemName)?.cssVars?.theme ?? {}
).filter(([, value]) => !value.startsWith("var("))
