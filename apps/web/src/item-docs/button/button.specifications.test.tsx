import { readFileSync } from "node:fs"
import { join } from "node:path"
import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { buttonClass } from "@/components/button.tsx"
import {
  buttonColors,
  buttonMeasurements,
  buttonSpecification,
  buttonStates,
  forcedLayers,
} from "./button.specifications.tsx"

function registrySource(path: string): string {
  return readFileSync(join(import.meta.dirname, "../../../../../registry", path), "utf8")
}

const source = registrySource("components/button.tsx")
const styles = registrySource("styles/button.css")

function classesOf(look: Parameters<typeof buttonClass>[0]): ReadonlyArray<string> {
  return buttonClass(look).split(" ")
}

describe("button specifications", () => {
  const variantTables = buttonSpecification.variants ?? []

  function drawnIn(by: string): ReadonlyArray<string> {
    const rows = variantTables.find((table) => table.by === by)?.rows ?? []
    return rows.flatMap(({ name, Specimen }) => {
      const { container, unmount } = render(<Specimen />)
      const drawn = Array.from(
        container.querySelectorAll<HTMLElement>("[data-slot=button]"),
        (button) => `${name}: ${button.dataset.variant} ${button.dataset.color}`
      )
      unmount()
      return drawn
    })
  }

  it("splits the variants by variant, color, size and content", () => {
    expect(variantTables.map(({ by, rows }) => [by, rows.map((row) => row.name)])).toEqual([
      [
        "Variant",
        [
          'variant="filled"',
          'variant="outline"',
          'variant="ghost"',
          'variant="hero"',
          'variant="inline"',
        ],
      ],
      ["Color", ['color="primary"', 'color="secondary"', 'color="destructive"', 'color="neutral"']],
      ["Size", ['size="sm"', 'size="md"', 'size="lg"', "Icon only"]],
      ["Content", ["Label", "Icon before", "Icon after", "Addon", "Icon and addon", "Icon only"]],
    ])
  })

  it("draws each color on every variant that takes it", () => {
    expect(drawnIn("Color")).toEqual([
      'color="primary": filled primary',
      'color="primary": hero primary',
      'color="secondary": filled secondary',
      'color="destructive": filled destructive',
      'color="destructive": ghost destructive',
      'color="neutral": outline neutral',
      'color="neutral": ghost neutral',
      'color="neutral": inline neutral',
    ])
  })

  it.each(buttonColors)("lists only colour classes a $name button has", (row) => {
    const classes = classesOf(row.look)
    for (const name of [row.container, row.label, row.border]) {
      if (name !== null && name !== "inherits") {
        expect(classes).toContain(name)
      }
    }
  })

  it.each(buttonMeasurements)("lists only measurement classes a $name button has", (row) => {
    const classes = classesOf(row.look)
    for (const cell of row.cells) {
      for (const name of cell?.from?.split(" ") ?? []) {
        expect(classes).toContain(name)
      }
    }
  })

  it("lists only state classes and styles the source has", () => {
    for (const state of buttonStates) {
      for (const from of state.from) {
        expect(`${source}\n${styles}`).toContain(from)
      }
    }
  })

  it.each(buttonSpecification.anatomy?.parts ?? [])(
    "lists only anatomy classes the drawn button has for its $name",
    ({ name, details }) => {
      const classes = classesOf({ color: "secondary" })
      for (const { from } of details) {
        if (from === null) {
          continue
        }
        if (name === "Addon" || from === 'slot: "button-media"') {
          expect(source).toContain(from)
        } else {
          expect(classes).toContain(from)
        }
      }
    }
  )

  it("forces the hover layer at the strength the stylesheet draws them", () => {
    for (const [className, percent] of forcedLayers) {
      expect(className).toBe(`before:opacity-${percent}`)
      expect(styles).toContain(`opacity: ${percent / 100};`)
    }
  })
})
