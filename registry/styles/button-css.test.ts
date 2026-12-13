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

describe("button.css", () => {
  it("matches the css the button item installs", () => {
    const [stylesheet] = parseBlock(
      readFileSync(join(import.meta.dirname, "button.css"), "utf8"),
      0
    )
    const button = registry.items.find((item) => item.name === "button")

    expect(button?.css).toEqual(stylesheet)
  })
})
