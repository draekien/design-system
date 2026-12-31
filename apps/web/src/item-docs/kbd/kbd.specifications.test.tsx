import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import { kbdSpecification } from "./kbd.specifications.tsx"
import { CommandK } from "./kbd-parts.specifications.tsx"

const source = registrySource("components/kbd.tsx")

describe("kbd specifications", () => {
  it("lists only classes the source has", () => {
    expect(missingClasses(sourcedClasses(kbdSpecification), source)).toEqual([])
  })

  it("lists only anatomy classes a keycap combination has", () => {
    const { container } = render(<CommandK />)
    const classes = Array.from(container.querySelectorAll("*"), (node) =>
      (node.getAttribute("class") ?? "").split(" ")
    ).flat()
    const listed = sourcedClasses({
      ...kbdSpecification,
      color: undefined,
      measurements: undefined,
    })

    expect(listed.filter((name) => !classes.includes(name))).toEqual([])
  })

  it("has no variant table, since no prop picks a look", () => {
    expect(kbdSpecification.variants).toBeUndefined()
  })
})
