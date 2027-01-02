import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"

type CssObject = { [key: string]: string | CssObject }

const packageDir = join(import.meta.dirname, "..")
const registry: { items: ReadonlyArray<{ name: string; css?: CssObject }> } = JSON.parse(
  readFileSync(join(packageDir, "registry.json"), "utf8")
)

const paintExemptions: Record<string, ReadonlyArray<string>> = {
  menu: ["--menu-fade-top", "--menu-fade-bottom"],
}
const repeated: string[] = []

function parseBlock(source: string, start: number): readonly [CssObject, number] {
  const block: CssObject = {}
  let buffer = ""
  let index = start
  while (index < source.length) {
    const character = source[index]
    if (character === "{") {
      const [child, end] = parseBlock(source, index + 1)
      const selector = buffer.trim().replace(/\s+/g, " ")
      if (selector in block) {
        repeated.push(selector)
      }
      block[selector] = child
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

function transitioned(block: CssObject): ReadonlyArray<string> {
  return Object.entries(block).flatMap(([property, value]) => {
    if (typeof value !== "string") {
      return transitioned(value)
    }
    return property === "transition" || property === "transition-property"
      ? value.split(/,(?![^(]*\))/).map((part) => part.trim().split(" ")[0] ?? "")
      : []
  })
}

describe.each([
  "button",
  "card",
  "checkbox",
  "kbd",
  "menu",
  "press-feedback",
  "switch",
  "tabs",
  "toggle",
  "toggle-group",
])("%s.css", (name) => {
  const source = readFileSync(join(import.meta.dirname, `${name}.css`), "utf8")
  const [stylesheet] = parseBlock(source.replace(/\/\*.*?\*\//gs, ""), 0)

  it("repeats no selector in a block, which the registry's JSON keys would drop", () => {
    expect(repeated).toEqual([])
  })

  it("matches the css the item installs", () => {
    const item = registry.items.find((entry) => entry.name === name)

    expect(item?.css).toEqual(stylesheet)
  })

  it("installs the rules in the order the stylesheet cascades them", () => {
    const item = registry.items.find((entry) => entry.name === name)

    expect(JSON.stringify(item?.css)).toBe(JSON.stringify(stylesheet))
  })

  it("never clips a background to text, which also paints visually hidden text", () => {
    expect(JSON.stringify(stylesheet)).not.toContain("background-clip")
  })

  it("animates and transitions only compositor properties and the paint ones declared for it", () => {
    const animated = Object.entries(stylesheet)
      .filter(([selector]) => selector.startsWith("@keyframes"))
      .flatMap(([, frames]) => Object.values(frames))
      .flatMap((frame) => (typeof frame === "string" ? [] : Object.keys(frame)))

    expect(animated.length > 0).toBe(
      !["checkbox", "switch", "toggle", "toggle-group"].includes(name)
    )
    expect(
      [...animated, ...transitioned(stylesheet)].filter(
        (property) =>
          ![
            "translate",
            "transform",
            "scale",
            "opacity",
            ...(paintExemptions[name] ?? []),
          ].includes(property)
      )
    ).toEqual([])
  })
})

describe("button.css", () => {
  const [stylesheet] = parseBlock(readFileSync(join(import.meta.dirname, "button.css"), "utf8"), 0)

  it("holds the loading segment still under reduced motion", () => {
    expect(stylesheet).toMatchObject({
      "@layer components": {
        "@media (prefers-reduced-motion: reduce)": {
          '[data-slot="button-progress"]::after': { animation: "none", translate: "75% 0" },
        },
      },
    })
  })

  it("starts and ends the loading segment off the track, so the loop restarts unseen", () => {
    expect(stylesheet).toMatchObject({
      "@keyframes button-progress": {
        from: { translate: "-100% 0" },
        to: { translate: "250% 0" },
      },
    })
  })

  it("overrides the label shimmer an earlier install left behind", () => {
    expect(stylesheet).toMatchObject({
      "@layer components": {
        '[data-loading] > [data-slot="button-content"]': {
          "-webkit-text-fill-color": "currentColor",
          background: "none",
          animation: "none",
        },
        "@media (prefers-reduced-motion: reduce)": {
          '[data-loading] > [data-slot="button-content"]': { background: "none" },
        },
      },
    })
  })

  it("draws the inline bar where the bottom border is", () => {
    expect(stylesheet).toMatchObject({
      "@layer components": {
        '[data-variant="inline"] > [data-slot="button-progress"]': {
          bottom: "-1px",
        },
      },
    })
  })

  it("draws the loading bar in forced colours", () => {
    expect(stylesheet).toMatchObject({
      "@layer components": {
        "@media (forced-colors: active)": {
          '[data-slot="button-progress"]::before, [data-slot="button-progress"]::after': {
            background: "CanvasText",
          },
        },
      },
    })
  })

  it("moves the streak with a transition, so it also eases out when hover ends", () => {
    expect(stylesheet).toMatchObject({
      "@layer components": {
        "@media (pointer: fine) and (prefers-reduced-motion: no-preference)": {
          '[data-slot="button-streak"]::before': {
            transition: expect.stringMatching(/^translate /),
          },
          '[data-slot="button"]:not([data-disabled]):hover > [data-slot="button-streak"]::before': {
            translate: expect.any(String),
            animation: "none",
          },
        },
      },
    })
  })
})
