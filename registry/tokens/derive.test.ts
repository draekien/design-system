import { describe, expect, it } from "vitest"
import {
  buildDerivedRules,
  buildPresetRules,
  parseRecipe,
  type SourceToken,
  toCss,
  toRegistryCss,
} from "./derive.ts"

const stateHover = {
  kind: "state",
  alpha: 0.04,
  tint: {
    light: { lightness: 0.5, chroma: 0.2, alpha: 0.06 },
    dark: { lightness: 0.8, chroma: 0.12, alpha: 0.055 },
  },
}

const artTone = { kind: "art", hue: 2, chroma: 0.11, lightness: { light: 0.76, dark: 0.42 } }

const light: SourceToken[] = [
  { name: "primary", css: "oklch(0.6895 0.181 45.98)", recipe: { kind: "accent" } },
  { name: "ring", css: "oklch(0.64 0.2 40)", recipe: { kind: "edge" } },
  { name: "primary-foreground", css: "oklch(0.145 0 0)", recipe: { kind: "on-accent" } },
  { name: "background", css: "oklch(0.985 0 0)", recipe: { kind: "neutral", chroma: 0.67 } },
  { name: "destructive", css: "oklch(0.577 0.245 27.325)", recipe: undefined },
  {
    name: "state-hover",
    css: "oklch(0.145 0 0 / 4%)",
    recipe: stateHover,
  },
  { name: "art-tone-2", css: "oklch(0.871 0.006 286.286)", recipe: artTone },
]

const dark: SourceToken[] = [
  { name: "primary", css: "oklch(0.6895 0.181 45.98)", recipe: { kind: "accent" } },
  { name: "ring", css: "oklch(0.6895 0.181 45.98)", recipe: { kind: "edge" } },
  { name: "primary-foreground", css: "oklch(0.145 0 0)", recipe: { kind: "on-accent" } },
  { name: "border", css: "oklch(1 0 0 / 10%)", recipe: { kind: "neutral", chroma: 1 } },
  {
    name: "state-hover",
    css: "oklch(0.985 0 0 / 4%)",
    recipe: stateHover,
  },
  { name: "art-tone-2", css: "oklch(0.871 0.006 286.286)", recipe: artTone },
]

const css = toCss(buildDerivedRules({ light, dark }))

describe("parseRecipe", () => {
  it("reads each recipe kind", () => {
    expect(parseRecipe("primary", { kind: "accent" })).toEqual({ kind: "accent" })
    expect(parseRecipe("background", { kind: "neutral", chroma: 0.5 })).toEqual({
      kind: "neutral",
      chroma: 0.5,
    })
  })

  it("returns null for a token with no recipe", () => {
    expect(parseRecipe("destructive", undefined)).toBeNull()
  })

  it("fails the build on a recipe it cannot read", () => {
    expect(() => parseRecipe("primary", { kind: "glow" })).toThrow(/primary/)
    expect(() => parseRecipe("background", { kind: "neutral" })).toThrow(/background/)
    expect(() => parseRecipe("state-hover", { kind: "state", alpha: 0.04 })).toThrow(/state-hover/)
    expect(() => parseRecipe("art-tone-2", { kind: "art", hue: 4, chroma: 0.11 })).toThrow(
      /art-tone/
    )
  })
})

describe("buildDerivedRules", () => {
  it("defaults --seed to the light primary with zero specificity, so a consumer's :root wins", () => {
    expect(css).toContain(":where(:root) {\n  --seed: oklch(0.6895 0.181 45.98);\n}")
  })

  it("derives only inside a relative colour @supports block", () => {
    expect(css).toContain("@supports (color: oklch(from red l c h)) {")
    expect(css.indexOf("oklch(from var(--seed)")).toBeGreaterThan(
      css.indexOf("@supports (color: oklch(from red l c h))")
    )
  })

  it("recomputes the accent on every element that can change the seed or mood, at the static block's specificity so later CSS still overrides it", () => {
    expect(css).toContain(":root, [data-theme], [data-mood], [data-harmony] {")
    expect(css).toContain(
      ".dark, .dark[data-theme], .dark [data-theme], .dark[data-mood], .dark [data-mood], .dark[data-harmony], .dark [data-harmony] {"
    )
    expect(css).not.toContain("html")
  })

  it("clamps the light primary to 0.4–0.72 and turns yellows towards amber with more chroma", () => {
    expect(css).toContain(
      "--primary: oklch(from var(--seed) clamp(0.4, l, 0.72) calc(c + max(0, l - 0.72) * 0.25) calc(h - max(0, l - 0.72) * 140 * clamp(0, 1 - max(h - 95, 95 - h) / 40, 1)));"
    )
  })

  it("clamps the dark primary to 0.65–0.8 with chroma at most 0.2", () => {
    expect(css).toContain(
      "--primary: oklch(from var(--seed) clamp(0.65, l, 0.8) min(calc(c + max(0, l - 0.8) * 0.25), 0.2) calc(h - max(0, l - 0.8) * 140 * clamp(0, 1 - max(h - 95, 95 - h) / 40, 1)));"
    )
  })

  it("draws the light ring darker than the primary, capped at 0.64, and the dark ring as the primary", () => {
    expect(css).toContain(
      "--ring: oklch(from var(--primary) min(calc(l - 0.0495), 0.64) calc(c + 0.019) calc(h - 5.98));"
    )
    expect(css).toContain("--ring: var(--primary);")
  })

  it("picks ink or paper on the primary by lightness, and by contrast-color() where supported", () => {
    expect(css).toContain(
      "--primary-foreground: oklch(from var(--primary) calc(0.145 + clamp(0, (0.565 - l) * 1000, 1) * 0.84) 0 0);"
    )
    expect(css).toContain(
      "@supports (color: contrast-color(red)) and (color: oklch(from red l c h)) {"
    )
    expect(css).toContain(
      "--primary-foreground: oklch(from contrast-color(var(--primary)) calc(0.145 + l * 0.84) 0 0);"
    )
  })

  it("sets the mood chroma from data-mood", () => {
    expect(css).toContain('[data-mood="tinted"] {\n    --mood-chroma: 0.012;')
    expect(css).toContain('[data-mood="vivid"] {\n    --mood-chroma: 0.03;')
    expect(css).toContain('[data-mood="neutral"] {\n    --mood-chroma: 0;')
  })

  it("tints neutrals with the seed hue only under a tinted or vivid mood, keeping each lightness and alpha", () => {
    expect(css).toContain(
      ':is([data-mood="tinted"], [data-mood="vivid"]), :is([data-mood="tinted"], [data-mood="vivid"]) :is([data-theme], [data-mood], [data-harmony]) {\n    --background: oklch(from var(--seed) 0.985 calc(var(--mood-chroma) * 0.67) h);'
    )
    expect(css).toContain(
      "--border: oklch(from var(--seed) 1 calc(var(--mood-chroma) * 1) h / 10%);"
    )
  })

  it("restores the static neutrals under a nested neutral mood", () => {
    expect(css).toContain(
      '[data-mood="neutral"], :is([data-mood="tinted"], [data-mood="vivid"]) [data-mood="neutral"] {\n    --background: oklch(0.985 0 0);'
    )
  })

  it("leaves tokens without a recipe out", () => {
    expect(css).not.toContain("--destructive")
  })
})

describe("buildPresetRules", () => {
  it("sets the seed for each data-theme", () => {
    expect(toCss(buildPresetRules([{ name: "ocean", css: "oklch(0.6 0.15 240)" }]))).toBe(
      '[data-theme="ocean"] {\n  --seed: oklch(0.6 0.15 240);\n}\n'
    )
  })
})

describe("toRegistryCss", () => {
  it("nests the same rules as a shadcn css object", () => {
    const registry = toRegistryCss(buildDerivedRules({ light, dark }))

    expect(registry[":where(:root)"]).toEqual({ "--seed": "oklch(0.6895 0.181 45.98)" })
    expect(
      registry["@supports (color: oklch(from red l c h))"][
        ":root, [data-theme], [data-mood], [data-harmony]"
      ]
    ).toMatchObject({ "--ring": expect.stringContaining("min(calc(l - 0.0495), 0.64)") })
  })
})

describe("state recipes", () => {
  it("draw the foreground at the token's alpha until a harmony mixes in the seed tint, no more saturated than the seed", () => {
    expect(css).toContain(
      "--state-hover: color-mix(in oklab, oklch(from var(--foreground) l c h / 4%), oklch(from var(--seed) 0.5 min(c, 0.2) calc(h + var(--harmony-turn, 0)) / 6%) var(--harmony-mix, 0%));"
    )
    expect(css).toContain(
      "--state-hover: color-mix(in oklab, oklch(from var(--foreground) l c h / 4%), oklch(from var(--seed) 0.8 min(c, 0.12) calc(h + var(--harmony-turn, 0)) / 5.5%) var(--harmony-mix, 0%));"
    )
  })

  it("turn the tint 30 degrees either way, and monochrome mixes none of it", () => {
    expect(css).toContain('[data-harmony="monochrome"] {\n    --harmony-mix: 0%;')
    expect(css).toContain(
      '[data-harmony="analogous-next"] {\n    --harmony-mix: 100%;\n    --harmony-turn: 30;'
    )
    expect(css).toContain(
      '[data-harmony="analogous-previous"] {\n    --harmony-mix: 100%;\n    --harmony-turn: -30;'
    )
  })
})

describe("art recipes", () => {
  it("draw each mode's lightness at the recipe chroma on the hue the element marked data-art sets", () => {
    expect(css).toContain("[data-art] {\n  --art-tone-2: oklch(0.76 0.11 var(--art-hue-2));\n}")
    expect(css).toContain(
      ".dark[data-art], .dark [data-art] {\n  --art-tone-2: oklch(0.42 0.11 var(--art-hue-2));\n}"
    )
  })

  it("need no relative colour support, so they sit outside every @supports block", () => {
    const firstSupports = css.indexOf("@supports")
    expect(firstSupports).toBeGreaterThan(css.indexOf("--art-tone-2"))
    expect(css.slice(firstSupports)).not.toContain("--art-tone-2")
  })

  it("fail the build when the light and dark token files hold different art recipes", () => {
    const drifted = { ...artTone, lightness: { light: 0.76, dark: 0.6 } }
    expect(() =>
      buildDerivedRules({
        light,
        dark: dark.map((token) =>
          token.name === "art-tone-2" ? { ...token, recipe: drifted } : token
        ),
      })
    ).toThrow(/art-tone-2/)
  })
})

describe("a neutral token with a harmony chroma", () => {
  const fill = {
    name: "secondary",
    css: "oklch(0.925 0.003 286)",
    recipe: { kind: "neutral", chroma: 1, harmony: 0.02 },
  }
  const tinted = toCss(buildDerivedRules({ light: [...light, fill], dark: [...dark, fill] }))
  const turned =
    "oklch(from var(--seed) 0.925 min(c, 0.02) calc(h + var(--harmony-turn, 0))) var(--harmony-mix, 0%)"

  it("turns the fill under a harmony, from the neutral it has without one", () => {
    expect(tinted).toContain(`--secondary: color-mix(in oklab, oklch(0.925 0.003 286), ${turned});`)
    expect(tinted).toContain(
      '[data-harmony^="analogous"], [data-harmony^="analogous"] :is([data-theme], [data-mood], [data-harmony]):not(:where(:is([data-mood="tinted"], [data-mood="vivid"])))'
    )
  })

  it("keeps the mood's neutral as the base of the turn", () => {
    expect(tinted).toContain(
      `--secondary: color-mix(in oklab, oklch(from var(--seed) 0.925 calc(var(--mood-chroma) * 1) h), ${turned});`
    )
  })
})
