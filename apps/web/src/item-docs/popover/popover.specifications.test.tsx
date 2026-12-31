import { describe, expect, it } from "vitest"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import { popoverSpecification } from "./popover.specifications.tsx"

const source = registrySource("components/popover.tsx")

describe("popover specifications", () => {
  it("lists only classes the source has", () => {
    const classes = sourcedClasses(popoverSpecification).filter(
      (name) => !["sideOffset", "=", "4,", '"data-slot": "popover-trigger"'].includes(name)
    )

    expect(missingClasses(classes, source)).toEqual([])
    expect(source).toContain("sideOffset = 4,")
    expect(source).toContain('"data-slot": "popover-trigger"')
  })
})
