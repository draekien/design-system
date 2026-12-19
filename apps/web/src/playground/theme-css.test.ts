import { describe, expect, it } from "vitest"
import {
  canvasOverrideCss,
  formatOklch,
  isColorValue,
  parseOklch,
  readThemeTokens,
  setThemeToken,
  siteThemeCss,
} from "./theme-css.ts"

const css = `:root {
  --primary: oklch(0.6895 0.181 45.98);
  --radius: 0.625rem;
}

.dark {
  --primary: oklch(0.92 0.004 286.32);
  --border: oklch(1 0 0 / 10%);
}`

describe("siteThemeCss", () => {
  it("holds the light and dark blocks of the site's generated tokens", () => {
    const names = (mode: "light" | "dark") =>
      readThemeTokens(siteThemeCss, mode).map(({ name }) => name)

    expect(names("light")).toContain("--background")
    expect(names("dark")).toContain("--background")
    expect(siteThemeCss).toMatch(/^:root \{\n {2}--[\s\S]*\n\}\n\n\.dark \{\n {2}--[\s\S]*\n\}$/)
  })
})

describe("readThemeTokens", () => {
  it("reads the declarations of one mode's block", () => {
    expect(readThemeTokens(css, "dark").map(({ name, value }) => [name, value])).toEqual([
      ["--primary", "oklch(0.92 0.004 286.32)"],
      ["--border", "oklch(1 0 0 / 10%)"],
    ])
  })
})

describe("setThemeToken", () => {
  it("replaces one token's value in one mode and leaves the rest of the text alone", () => {
    const next = setThemeToken(css, "dark", "--primary", "oklch(0.7 0.18 46)")

    expect(next).toBe(css.replace("oklch(0.92 0.004 286.32)", "oklch(0.7 0.18 46)"))
  })
})

describe("colour values", () => {
  it.each([
    ["oklch(0.6895 0.181 45.98)", true],
    ["#f26f21", true],
    ["hsl(24 89% 54%)", true],
    ["0.625rem", false],
  ])("treats %s as a colour: %s", (value, expected) => {
    expect(isColorValue(value)).toBe(expected)
  })

  it("parses and formats oklch with opacity", () => {
    const color = parseOklch("oklch(1 0 0 / 10%)")

    expect(color).toEqual({ l: 1, c: 0, h: 0, alpha: 0.1 })
    expect(color === null ? null : formatOklch(color)).toBe("oklch(1 0 0 / 10%)")
  })
})

describe("canvasOverrideCss", () => {
  it("keeps only the tokens that differ from this site's theme, each in its own mode", () => {
    const edited = setThemeToken(
      setThemeToken(siteThemeCss, "light", "--primary", "red"),
      "dark",
      "--ring",
      "blue"
    )

    expect(canvasOverrideCss(edited)).toBe(
      ":root:not(.dark) { --primary: red; }\n\n:root.dark { --ring: blue; }"
    )
  })

  it("returns nothing for this site's own theme", () => {
    expect(canvasOverrideCss(siteThemeCss)).toBe("")
  })

  it("keeps every other rule as written", () => {
    expect(canvasOverrideCss(":root, .light { --primary: red; }")).toBe(
      ":root, .light { --primary: red; }"
    )
  })
})
