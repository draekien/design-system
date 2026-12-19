import { describe, expect, it } from "vitest"
import {
  canvasThemeAttributes,
  defaultPlaygroundTheme,
  type PlaygroundTheme,
  parsePlaygroundTheme,
  presetNames,
  usesSiteTheme,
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

describe("canvasThemeAttributes", () => {
  it("names the default ember preset and no mood for the site theme", () => {
    expect(canvasThemeAttributes(defaultPlaygroundTheme)).toEqual({ "data-theme": "ember" })
  })

  it("names the preset and the mood", () => {
    expect(
      canvasThemeAttributes(theme({ accent: { kind: "preset", name: "ocean" }, mood: "tinted" }))
    ).toEqual({ "data-theme": "ocean", "data-mood": "tinted" })
  })

  it("names the harmony unless it is monochrome", () => {
    expect(canvasThemeAttributes(theme({ harmony: "analogous-next" }))).toEqual({
      "data-theme": "ember",
      "data-harmony": "analogous-next",
    })
  })

  it("sets a custom seed inline on a custom data-theme", () => {
    expect(canvasThemeAttributes(theme({ accent: { kind: "custom", seed: "#0f766e" } }))).toEqual({
      "data-theme": "custom",
      style: { "--seed": "#0f766e" },
    })
  })
})

describe("usesSiteTheme", () => {
  it("is true only with no CSS, the ember preset and the neutral mood", () => {
    expect(usesSiteTheme(defaultPlaygroundTheme)).toBe(true)
    expect(usesSiteTheme(theme({ mood: "tinted" }))).toBe(false)
    expect(usesSiteTheme(theme({ harmony: "analogous-next" }))).toBe(false)
    expect(usesSiteTheme(theme({ accent: { kind: "preset", name: "iris" } }))).toBe(false)
    expect(usesSiteTheme(theme({ css: ":root { --primary: red; }" }))).toBe(false)
  })
})
