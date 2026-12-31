#!/usr/bin/env node
import { readFileSync } from "node:fs"
import { contrastRatio, readThemes } from "../../../../registry/tokens/contrast.ts"

const [, , ...pairs] = process.argv
if (pairs.length === 0) {
  console.error("usage: node contrast.mjs <fg-token>:<bg-token> ...  e.g. card:primary muted-foreground:card")
  process.exit(1)
}

const themes = readThemes(
  readFileSync(new URL("../../../../registry/styles/tokens.gen.css", import.meta.url), "utf8")
)

for (const pair of pairs) {
  const [fg, bg] = pair.split(":")
  const cells = Object.entries(themes).map(([theme, values]) => {
    if (!values[fg] || !values[bg]) return `${theme} n/a (not an opaque oklch token)`
    return `${theme} ${contrastRatio(values[fg], values[bg]).toFixed(2)}`
  })
  console.log(`${pair.padEnd(36)} ${cells.join("  ")}`)
}
