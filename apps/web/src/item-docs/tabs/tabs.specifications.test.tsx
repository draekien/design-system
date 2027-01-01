import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Anatomy } from "../../playground/anatomy.tsx"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import { tabsSpecification, tabsStates } from "./tabs.specifications.tsx"

const stylesheetFills = registrySource("styles/tabs.css").replaceAll(
  /var\(--color-([\w-]+)\)/g,
  " bg-$1 "
)
const source = `${registrySource("components/tabs.tsx")} ${stylesheetFills}`

describe("tabs specifications", () => {
  it("lists only classes the source has", () => {
    expect(missingClasses(sourcedClasses(tabsSpecification), source)).toEqual([])
  })

  it("draws its anatomy without a button inside a button", () => {
    const { anatomy } = tabsSpecification
    if (anatomy === undefined) {
      throw new Error("Tabs has no anatomy.")
    }
    const { container } = render(<Anatomy anatomy={anatomy} />)

    expect(container.querySelectorAll("[data-part]").length).toBeGreaterThan(0)
    expect(container.querySelector("button button")).toBeNull()
  })

  it("names only classes the source has for each state", () => {
    expect(
      missingClasses(
        tabsStates.flatMap(({ from }) => [...from]),
        source
      )
    ).toEqual([])
  })
})
