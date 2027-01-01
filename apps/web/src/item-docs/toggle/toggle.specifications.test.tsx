import { describe, expect, it } from "vitest"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import { toggleMeasurements, toggleSpecification, toggleStates } from "./toggle.specifications.tsx"

const source = registrySource(
  "components/toggle.tsx",
  "components/button.tsx",
  "styles/toggle.css",
  "styles/button.css"
)

describe("toggle specifications", () => {
  it("lists only classes the source has", () => {
    expect(missingClasses(sourcedClasses(toggleSpecification), source)).toEqual([])
  })

  it("lists only state classes and styles the source has", () => {
    for (const from of toggleStates.flatMap((state) => state.from)) {
      expect(source).toContain(from)
    }
  })

  it("measures every size a toggle takes", () => {
    expect(toggleMeasurements.map((row) => row.name)).toEqual(["sm", "md", "icon-sm", "icon"])
  })
})
