import { readFile } from "node:fs/promises"
import { build, defineConfig, parse } from "@terrazzo/parser"
import { describe, expect, it } from "vitest"
import { tokensConfig } from "../terrazzo.config.ts"

const config = defineConfig(tokensConfig, { cwd: new URL("../", import.meta.url) })

async function freshBuild() {
  const filename = new URL("./tokens.resolver.json", import.meta.url)
  const { tokens, sources, resolver } = await parse(
    [{ filename, src: await readFile(filename, "utf8") }],
    {
      config,
    }
  )
  const { outputFiles } = await build(tokens, { sources, config, resolver })
  return new Map(outputFiles.map((file) => [file.filename, String(file.contents)]))
}

function blockVariables(css: string, selector: string) {
  const start = css.indexOf(`${selector} {`)
  const block = start === -1 ? "" : css.slice(start, css.indexOf("}", start))
  return Object.fromEntries(
    Array.from(block.matchAll(/--([\w-]+): ([^;]+);/g), (match) => [match[1], match[2]])
  )
}

describe("generated token CSS", () => {
  it("matches a fresh build of the token source", async () => {
    for (const [filename, contents] of await freshBuild()) {
      const committed = await readFile(new URL(filename, config.outDir), "utf8")

      expect(committed, `${filename} is stale; run pnpm build`).toBe(contents)
    }
  })

  it("maps every light colour variable to a Tailwind colour", async () => {
    const files = await freshBuild()
    const rootBlock = /:root \{([^}]*)\}/.exec(files.get("tokens.gen.css") ?? "")?.[1] ?? ""
    const colorNames = Array.from(rootBlock.matchAll(/--([\w-]+): oklch/g), (match) => match[1])

    expect(colorNames).toHaveLength(22)
    for (const name of colorNames) {
      expect(files.get("theme.gen.css")).toContain(`--color-${name}: var(--${name});`)
    }
  })

  it("publishes the same light and dark variables in the tokens registry item", async () => {
    const files = await freshBuild()
    const css = files.get("tokens.gen.css") ?? ""
    const registry = JSON.parse(files.get("../registry.json") ?? "{}")
    const tokens = registry.items.find((item: { name: string }) => item.name === "tokens")

    expect(tokens.cssVars.light).toEqual(blockVariables(css, ":root"))
    expect(tokens.cssVars.dark).toEqual(blockVariables(css, ".dark"))
  })

  it("publishes the same theme variables in the tokens registry item", async () => {
    const files = await freshBuild()
    const registry = JSON.parse(files.get("../registry.json") ?? "{}")
    const tokens = registry.items.find((item: { name: string }) => item.name === "tokens")

    expect(tokens.cssVars.theme).toEqual(
      blockVariables(files.get("theme.gen.css") ?? "", "@theme inline")
    )
  })

  it("publishes the seed rules in tokens and the preset rules in theme-presets", async () => {
    const files = await freshBuild()
    const registry = JSON.parse(files.get("../registry.json") ?? "{}")
    const item = (name: string) =>
      registry.items.find((candidate: { name: string }) => candidate.name === name)
    const seedCss = files.get("seed.gen.css") ?? ""

    expect(item("tokens").css).toHaveProperty('@import "@fontsource-variable/mona-sans/wdth.css"')
    expect(item("tokens").css[":where(:root)"]["--seed"]).toBe(
      blockVariables(seedCss, ":where(:root)").seed
    )
    expect(Object.keys(item("theme-presets").css)).toHaveLength(13)
    expect(item("theme-presets").css['[data-theme="ocean"]']).toEqual({
      "--seed": "oklch(0.6 0.15 240)",
    })
  })

  it("keeps the default seed on the light primary, so no override renders today's accent", async () => {
    const files = await freshBuild()
    const root = blockVariables(files.get("tokens.gen.css") ?? "", ":root")

    expect(files.get("seed.gen.css")).toContain(`--seed: ${root.primary};`)
  })
})
