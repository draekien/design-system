#!/usr/bin/env node
import { readFileSync } from "node:fs"

const [, , ...pairs] = process.argv
if (pairs.length === 0) {
  console.error("usage: node contrast.mjs <fg-token>:<bg-token> ...  e.g. card:primary muted-foreground:card")
  process.exit(1)
}

const css = readFileSync(new URL("../../../../registry/styles/tokens.gen.css", import.meta.url), "utf8")

function readTheme(selector) {
  const start = css.indexOf(`${selector} {`)
  const body = css.slice(start, css.indexOf("}", start))
  const values = {}
  for (const [, name, value] of body.matchAll(/--([\w-]+):\s*([^;]+);/g)) {
    const opaque = value.match(/^oklch\(([\d.]+) ([\d.]+) ([\d.]+)\)$/)
    values[name] = opaque ? opaque.slice(1).map(Number) : null
  }
  return values
}

const light = readTheme(":root")
const themes = { light, dark: { ...light, ...readTheme(".dark") } }

const clamp = (x) => Math.min(Math.max(x, 0), 1)

function luminance([L, C, h]) {
  const a = C * Math.cos((h * Math.PI) / 180)
  const b = C * Math.sin((h * Math.PI) / 180)
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  const r = clamp(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s)
  const g = clamp(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s)
  const bl = clamp(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s)
  return 0.2126 * r + 0.7152 * g + 0.0722 * bl
}

function ratio(fg, bg) {
  const [a, b] = [luminance(fg), luminance(bg)]
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

for (const pair of pairs) {
  const [fg, bg] = pair.split(":")
  const cells = Object.entries(themes).map(([theme, values]) => {
    if (!values[fg] || !values[bg]) return `${theme} n/a (not an opaque oklch token)`
    return `${theme} ${ratio(values[fg], values[bg]).toFixed(2)}`
  })
  console.log(`${pair.padEnd(36)} ${cells.join("  ")}`)
}
