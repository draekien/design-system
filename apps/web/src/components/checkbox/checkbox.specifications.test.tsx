import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Checkbox } from "@/components/checkbox.tsx"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import { checkboxSpecification, checkboxStates } from "./checkbox.specifications.tsx"

const source = registrySource("components/checkbox.tsx")

describe("checkbox specifications", () => {
  it("lists only classes the source has", () => {
    expect(missingClasses(sourcedClasses(checkboxSpecification), source)).toEqual([])
  })

  it("lists only classes the drawn checkbox has", () => {
    const { container } = render(<Checkbox aria-label="Accept the terms" />)
    const drawn = Array.from(container.querySelectorAll("*"), (element) =>
      element.getAttribute("class")
    ).join(" ")

    expect(missingClasses(sourcedClasses(checkboxSpecification), drawn)).toEqual([])
  })

  it("lists only state classes the source has", () => {
    for (const from of checkboxStates.flatMap((state) => state.from)) {
      expect(source).toContain(from)
    }
  })

  it("lists no variants, as the component takes no variant prop", () => {
    expect(checkboxSpecification.variants).toBeUndefined()
    expect(source).not.toContain("variant")
  })
})
