import { describe, expect, it } from "vitest"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import { labelSpecification, labelStates } from "./label.specifications.tsx"

const source = registrySource("components/label.tsx")

describe("label specifications", () => {
  it("lists only classes the source has", () => {
    expect(missingClasses(sourcedClasses(labelSpecification), source)).toEqual([])
  })

  it("lists only state classes the source has", () => {
    expect(
      missingClasses(
        labelStates.flatMap((state) => [...state.from]),
        source
      )
    ).toEqual([])
  })
})
