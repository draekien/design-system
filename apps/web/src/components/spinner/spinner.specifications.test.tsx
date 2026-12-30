import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Spinner } from "@/components/spinner.tsx"
import { Switch } from "@/components/switch.tsx"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import { spinnerSpecification, spinnerStates } from "./spinner.specifications.tsx"

const source = registrySource("components/spinner.tsx", "components/switch.tsx")

function classesIn(element: React.ReactElement): ReadonlyArray<string> {
  const { container, unmount } = render(element)
  const classes = Array.from(container.querySelectorAll("*"), (node) =>
    (node.getAttribute("class") ?? "").split(" ")
  ).flat()
  unmount()
  return classes
}

describe("spinner specifications", () => {
  it("lists only classes the source has", () => {
    expect(missingClasses(sourcedClasses(spinnerSpecification), source)).toEqual([])
  })

  it("lists only anatomy classes a spinner has", () => {
    const classes = classesIn(<Spinner />)
    for (const part of spinnerSpecification.anatomy?.parts ?? []) {
      for (const { from } of part.details) {
        expect(classes).toContain(from)
      }
    }
  })

  it.each([
    ["Default", <Spinner key="default" />],
    ["Switch thumb", <Switch key="switch" aria-label="Email reminders" pending />],
  ])("lists only measurement classes the %s spinner has", (name, element) => {
    const classes = classesIn(element)
    const row = spinnerSpecification.measurements?.rows.find((item) => item.name === name)
    expect(row).toBeDefined()
    for (const cell of row?.cells ?? []) {
      expect(classes).toContain(cell?.from)
    }
  })

  it("has no variant table, since no prop picks a look", () => {
    expect(spinnerSpecification.variants).toBeUndefined()
  })

  it("lists only state classes the source has", () => {
    for (const state of spinnerStates) {
      for (const from of state.from) {
        expect(source).toContain(from)
      }
    }
  })
})
