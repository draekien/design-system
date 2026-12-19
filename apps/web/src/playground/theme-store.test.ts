import { describe, expect, it } from "vitest"
import {
  defaultPlaygroundTheme,
  type PlaygroundTheme,
  parsePlaygroundTheme,
  presetNames,
  usesDefaultTheme,
} from "./theme-store.ts"

const theme = (overrides: Partial<PlaygroundTheme>): PlaygroundTheme => ({
  ...defaultPlaygroundTheme,
  ...overrides,
})

describe("parsePlaygroundTheme", () => {
  it("reads a theme stored before seeds existed as the ember preset and neutral mood", () => {
    expect(parsePlaygroundTheme(JSON.stringify({ mode: "dark", css: ":root{}" }))).toEqual({
      mode: "dark",
      css: ":root{}",
      accent: { kind: "preset", name: "ember" },
      mood: "neutral",
      harmony: "monochrome",
    })
  })

  it("keeps a stored preset and mood", () => {
    const stored = {
      mode: "light",
      css: "",
      accent: { kind: "preset", name: "nord" },
      mood: "vivid",
      harmony: "analogous-previous",
    }

    expect(parsePlaygroundTheme(JSON.stringify(stored))).toEqual(stored)
  })

  it("falls back to the ember preset for a preset that no longer exists", () => {
    const stored = { accent: { kind: "preset", name: "solarized" } }

    expect(parsePlaygroundTheme(JSON.stringify(stored)).accent).toEqual({
      kind: "preset",
      name: "ember",
    })
  })
})

describe("presetNames", () => {
  it("lists every preset in the theme-presets item", () => {
    expect(presetNames).toEqual([
      "ember",
      "ocean",
      "forest",
      "iris",
      "rose",
      "slate",
      "stone",
      "sage",
      "heather",
      "catppuccin",
      "nord",
      "tokyo-night",
      "rose-pine",
    ])
  })
})

describe("usesDefaultTheme", () => {
  it("is true only with no CSS, the ember preset and the neutral mood", () => {
    expect(usesDefaultTheme(defaultPlaygroundTheme)).toBe(true)
    expect(usesDefaultTheme(theme({ mood: "tinted" }))).toBe(false)
    expect(usesDefaultTheme(theme({ harmony: "analogous-next" }))).toBe(false)
    expect(usesDefaultTheme(theme({ accent: { kind: "preset", name: "iris" } }))).toBe(false)
    expect(usesDefaultTheme(theme({ css: ":root { --primary: red; }" }))).toBe(false)
  })
})
