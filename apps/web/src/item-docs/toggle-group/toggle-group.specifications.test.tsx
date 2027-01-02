import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Anatomy } from "../../playground/anatomy.tsx"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import { toggleGroupSpecification, toggleGroupStates } from "./toggle-group.specifications.tsx"

const source = registrySource(
  "components/toggle-group.tsx",
  "components/button.tsx",
  "components/separator.tsx"
)

describe("toggle group specifications", () => {
  it("lists only classes the source has", () => {
    expect(missingClasses(sourcedClasses(toggleGroupSpecification), source)).toEqual([])
  })

  it("names only classes the source has for each state", () => {
    expect(
      missingClasses(
        toggleGroupStates.flatMap(({ from }) => [...from]),
        source
      )
    ).toEqual([])
  })

  it("draws its anatomy without a button inside a button", () => {
    const { anatomy } = toggleGroupSpecification
    if (anatomy === undefined) {
      throw new Error("ToggleGroup has no anatomy.")
    }
    const { container } = render(<Anatomy anatomy={anatomy} />)

    expect(container.querySelectorAll("[data-part]").length).toBeGreaterThan(0)
    expect(container.querySelector("button button")).toBeNull()
  })
})
