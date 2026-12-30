import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Switch } from "@/components/switch.tsx"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import { switchSpecification, switchStates } from "./switch.specifications.tsx"

const source = registrySource("components/switch.tsx")

const classes = sourcedClasses(switchSpecification).filter(
  (name) => name !== 'data-slot="switch-lock"'
)

describe("switch specifications", () => {
  it("lists only classes the source has", () => {
    expect(missingClasses(classes, source)).toEqual([])
    expect(source).toContain('data-slot="switch-lock"')
  })

  it("lists only classes a pending, read-only switch draws", () => {
    const { container } = render(<Switch aria-label="Watch" pending readOnly />)
    const drawn = Array.from(container.querySelectorAll("*"), (element) =>
      element.getAttribute("class")
    ).join(" ")

    expect(missingClasses(classes, drawn)).toEqual([])
  })

  it("lists only state classes the source has", () => {
    for (const from of switchStates.flatMap((state) => state.from)) {
      expect(source).toContain(from)
    }
  })

  it("lists a configuration for each state prop and no variants", () => {
    expect(switchSpecification.configurations?.map((row) => row.setting)).toEqual([
      "Value",
      "Pending",
      "Disabled",
      "Read-only",
    ])
    expect(switchSpecification.variants).toBeUndefined()
    expect(source).not.toContain("variant")
  })
})
