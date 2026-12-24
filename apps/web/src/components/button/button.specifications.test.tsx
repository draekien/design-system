import { readFileSync } from "node:fs"
import { join } from "node:path"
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
  it.each(buttonColors)("lists only colour classes a $name button has", (row) => {
    const classes = classesOf({ variant: row.name })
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
      const classes = classesOf({ variant: "secondary" })
      for (const { from } of details) {
        if (from === null) {
          continue
        }
        if (name === "Addon" || from === "data-icon") {
          expect(source).toContain(from)
        } else {
          expect(classes).toContain(from)
        }
      }
    }
  )

  it("forces the hover and pressed layers at the strength the stylesheet draws them", () => {
    for (const [className, percent] of forcedLayers) {
      expect(className).toBe(`before:opacity-${percent}`)
      expect(styles).toContain(`opacity: 0.0${percent};`)
    }
  })
})
