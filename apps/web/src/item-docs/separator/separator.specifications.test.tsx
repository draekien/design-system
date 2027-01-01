import { describe, expect, it } from "vitest"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import { separatorSpecification } from "./separator.specifications.tsx"

describe("separator specifications", () => {
  it("lists only classes the source has", () => {
    const source = registrySource("components/separator.tsx")

    expect(missingClasses(sourcedClasses(separatorSpecification), source)).toEqual([])
  })
})
