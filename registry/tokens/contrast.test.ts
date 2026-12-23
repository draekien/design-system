import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { contrastRatio, readThemes } from "./contrast.ts"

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

describe("readThemes", () => {
  it("throws rather than reading a missing dark block as the light values", () => {
    expect(() => readThemes(":root {\n  --card: oklch(1 0 0);\n}")).toThrow(".dark")
  })
})
