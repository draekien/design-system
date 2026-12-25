import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { contrastRatio, readThemes, tintedContrastRatio } from "./contrast.ts"

const themes = readThemes(
  readFileSync(new URL("../styles/tokens.gen.css", import.meta.url), "utf8")
)

describe("control edge contrast", () => {
  it.each(["background", "card", "muted"])("is at least 3:1 on %s in both themes", (surface) => {
    for (const theme of [themes.light, themes.dark]) {
      const edge = theme["control-border"]
      const behind = theme[surface]
      if (!edge || !behind) {
        throw new Error(`control-border or ${surface} is not an opaque OKLCH colour.`)
      }

      expect(contrastRatio(edge, behind)).toBeGreaterThanOrEqual(3)
    }
  })
})

describe("control edge contrast on a tinted row", () => {
  it.each([
    ["hovered row on the background", "background", "foreground", 0.04],
    ["hovered row on a card", "card", "foreground", 0.04],
    ["hovered selected row on a card", "card", "foreground", 0.07],
    ["hovered selected row on the background", "background", "foreground", 0.07],
    ["hovered group row", "card", "muted", 0.7],
  ])("is at least 3:1 on a %s in both themes", (_name, under, tint, alpha) => {
    for (const theme of [themes.light, themes.dark]) {
      const edge = theme["control-border"]
      const below = theme[under]
      const over = theme[tint]
      if (!edge || !below || !over) {
        throw new Error(`control-border, ${under} or ${tint} is not an opaque OKLCH colour.`)
      }

      expect(tintedContrastRatio(edge, { under: below, over, alpha })).toBeGreaterThanOrEqual(3)
    }
  })
})

describe("status colour contrast", () => {
  it.each(["info", "success", "warning", "error"])(
    "draws %s text at least 4.5:1 on its fill, the background and a card in both themes",
    (status) => {
      for (const theme of [themes.light, themes.dark]) {
        for (const surface of [status, "background", "card"]) {
          const text = theme[`${status}-foreground`]
          const behind = theme[surface]
          if (!text || !behind) {
            throw new Error(`${status}-foreground or ${surface} is not an opaque OKLCH colour.`)
          }

          expect(contrastRatio(text, behind)).toBeGreaterThanOrEqual(4.5)
        }
      }
    }
  )
})

describe("destructive text contrast", () => {
  it.each([
    ["the background", "background", 0],
    ["a card", "card", 0],
    ["a muted highlight", "muted", 0],
    ["a hovered row", "background", 0.04],
    ["a hovered selected row", "background", 0.07],
  ])("is at least 4.5:1 on %s in both themes", (_name, under, alpha) => {
    for (const theme of [themes.light, themes.dark]) {
      const { destructive, foreground } = theme
      const below = theme[under]
      if (!(destructive && foreground && below)) {
        throw new Error(`destructive, foreground or ${under} is not an opaque OKLCH colour.`)
      }

      const ratio = tintedContrastRatio(destructive, { under: below, over: foreground, alpha })
      expect(ratio).toBeGreaterThanOrEqual(4.5)
    }
  })
})

describe("readThemes", () => {
  it("throws rather than reading a missing dark block as the light values", () => {
    expect(() => readThemes(":root {\n  --card: oklch(1 0 0);\n}")).toThrow(".dark")
  })
})
