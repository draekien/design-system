import { readFileSync } from "node:fs"
import type { BuildHookOptions, Plugin } from "@terrazzo/parser"
import {
  buildDerivedRules,
  buildPresetRules,
  type DerivedRules,
  type SourceToken,
  toCss,
} from "./derive.ts"

type Color = { colorSpace: string; components: ReadonlyArray<number | null>; alpha?: number }

const deriveExtension = "me.wpei.derive"

export function oklch({ colorSpace, components, alpha = 1 }: Color): string {
  if (colorSpace !== "oklch") {
    throw new Error(`Expected an oklch colour, received ${colorSpace}`)
  }
  const channels = components.map((component) => component ?? "none").join(" ")
  return `oklch(${channels}${alpha < 1 ? ` / ${Number((alpha * 100).toFixed(4))}%` : ""})`
}

function sourceTokens(
  getTransforms: BuildHookOptions["getTransforms"],
  theme: "light" | "dark"
): SourceToken[] {
  return getTransforms({ format: "css", input: { theme } })
    .filter((transform) => transform.token.id.startsWith("semantic.color."))
    .flatMap((transform) =>
      typeof transform.value === "string" && transform.localID !== undefined
        ? [
            {
              name: transform.localID.replace(/^--/, ""),
              css: transform.value,
              recipe: transform.token.$extensions?.[deriveExtension],
            },
          ]
        : []
    )
}

export function seedRules(getTransforms: BuildHookOptions["getTransforms"]): DerivedRules {
  return buildDerivedRules({
    light: sourceTokens(getTransforms, "light"),
    dark: sourceTokens(getTransforms, "dark"),
  })
}

export function presetRules(presets: URL): DerivedRules {
  const source: { preset: Record<string, { $type: string; $value: Color }> } = JSON.parse(
    readFileSync(presets, "utf8")
  )
  return buildPresetRules(
    Object.entries(source.preset).map(([name, token]) => ({ name, css: oklch(token.$value) }))
  )
}

export function seedTheme({ presets }: { presets: URL }): Plugin {
  return {
    name: "seed-theme",
    enforce: "post",
    build({ getTransforms, outputFile }) {
      outputFile("seed.gen.css", toCss(seedRules(getTransforms)))
      outputFile("theme-presets.gen.css", toCss(presetRules(presets)))
    },
  }
}
