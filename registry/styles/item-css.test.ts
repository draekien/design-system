import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"

type CssObject = { [key: string]: string | CssObject }

const packageDir = join(import.meta.dirname, "..")
const registry: { items: ReadonlyArray<{ name: string; css?: CssObject }> } = JSON.parse(
  readFileSync(join(packageDir, "registry.json"), "utf8")
)

function parseBlock(source: string, start: number): readonly [CssObject, number] {
  const block: CssObject = {}
  let buffer = ""
  let index = start
  while (index < source.length) {
    const character = source[index]
    if (character === "{") {
      const [child, end] = parseBlock(source, index + 1)
      block[buffer.trim().replace(/\s+/g, " ")] = child
      buffer = ""
      index = end
    } else if (character === ";") {
      const colon = buffer.indexOf(":")
      block[buffer.slice(0, colon).trim()] = buffer
        .slice(colon + 1)
        .trim()
        .replace(/\s+/g, " ")
      buffer = ""
    } else if (character === "}") {
      return [block, index]
    } else {
      buffer += character
    }
    index += 1
  }
  return [block, index]
}

describe.each(["button", "card"])("%s.css", (name) => {
  const [stylesheet] = parseBlock(readFileSync(join(import.meta.dirname, `${name}.css`), "utf8"), 0)

  it("matches the css the item installs", () => {
    const item = registry.items.find((entry) => entry.name === name)

    expect(item?.css).toEqual(stylesheet)
  })

  it("never clips a background to text, which also paints visually hidden text", () => {
    expect(JSON.stringify(stylesheet)).not.toContain("background-clip")
  })

  it("overrides the reduced motion declarations an earlier install left behind", () => {
    if (name === "button") {
      expect(stylesheet).toMatchObject({
        "@layer components": {
          "@media (prefers-reduced-motion: reduce)": {
            '[data-loading] > [data-slot="button-content"]': { background: "none" },
            '[data-slot="button-shimmer"]': { display: "block" },
          },
        },
      })
    }
  })

  it("animates only properties the compositor runs without layout or paint", () => {
    const animated = Object.entries(stylesheet)
      .filter(([selector]) => selector.startsWith("@keyframes"))
      .flatMap(([, frames]) => Object.values(frames))
      .flatMap((frame) => (typeof frame === "string" ? [] : Object.keys(frame)))

    expect(animated.length).toBeGreaterThan(0)
    expect(
      animated.filter((property) => !["translate", "transform", "opacity"].includes(property))
    ).toEqual([])
  })
})
