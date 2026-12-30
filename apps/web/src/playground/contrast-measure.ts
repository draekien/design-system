// biome-ignore lint/correctness/noUnresolvedImports: Vite resolves the ?raw suffix to the file as a string
import tokenCss from "@workspace/registry/styles/tokens.gen.css?raw"
import { contrastRatio, type Oklch, readThemes } from "@/tokens/contrast.ts"
import type { ContrastPair } from "../components/accessibility.ts"

const themes = readThemes(tokenCss)

function colourOf(theme: keyof typeof themes, token: string): Oklch {
  const colour = themes[theme][token]
  if (colour == null) {
    throw new Error(`--${token} is not an opaque colour in the ${theme} theme.`)
  }
  return colour
}

export function measure({ term, foreground, background }: ContrastPair): string {
  const ratios = (["light", "dark"] as const).map((theme) => {
    const value = contrastRatio(colourOf(theme, foreground), colourOf(theme, background))
    return `${value.toFixed(2)}:1 ${theme}`
  })
  const needed = term === "Label" || term === "Text" ? "4.5:1" : "3:1"
  return `${term} ${ratios.join(", ")}, needs ${needed}`
}
