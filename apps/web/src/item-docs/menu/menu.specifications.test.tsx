import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Anatomy } from "../../playground/anatomy.tsx"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import { menuSpecification, menuStates } from "./menu.specifications.tsx"

const source = registrySource("components/menu.tsx")

describe("menu specifications", () => {
  it("lists only classes the source has", () => {
    expect(missingClasses(sourcedClasses(menuSpecification), source)).toEqual([])
  })

  it("names only classes the source has for each state", () => {
    expect(
      missingClasses(
        menuStates.flatMap(({ from }) => [...from]),
        source
      )
    ).toEqual([])
  })

  it("draws its anatomy without a button inside a button", () => {
    const { anatomy } = menuSpecification
    if (anatomy === undefined) {
      throw new Error("Menu has no anatomy.")
    }
    const { container } = render(<Anatomy anatomy={anatomy} />)

    expect(container.querySelectorAll("[data-part]").length).toBeGreaterThan(0)
    expect(container.querySelector("button button")).toBeNull()
  })
})
