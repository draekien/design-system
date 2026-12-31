import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Figure } from "@/components/figure.tsx"
import { tokensOf } from "../../playground/specification-nav.ts"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import { compactClass, figureSpecification, figureStates } from "./figure.specifications.tsx"

const source = registrySource("components/figure.tsx")

describe("figure specifications", () => {
  it("lists only classes the registry source holds", () => {
    expect(missingClasses(sourcedClasses(figureSpecification), source)).toEqual([])
  })

  it("lists each state's source strings", () => {
    for (const { from } of figureStates) {
      for (const text of from) {
        expect(source).toContain(text)
      }
    }
  })

  it("lists the props the component takes", () => {
    for (const prop of ["value", "format", "locale", "render"]) {
      expect(source).toMatch(new RegExp(`\\b${prop}\\b`))
    }
    expect(figureSpecification.configurations?.map(({ setting }) => setting)).toEqual([
      "Format",
      "Locale",
      "Render",
    ])
  })

  it("puts the anatomy classes on the rendered figure", () => {
    const { container } = render(<Figure value={1} />)

    expect(container.querySelector("data")?.className.split(" ")).toEqual(
      expect.arrayContaining([...sourcedClasses(figureSpecification)])
    )
  })

  it("forces the compact state with the classes an abbreviated row fact uses", () => {
    const words = registrySource("components/list.tsx")
    for (const name of compactClass.split(" ")) {
      expect(words).toContain(`@max-abbreviate:${name}`)
    }
  })

  it("has no Tokens section", () => {
    expect(tokensOf("figure")).toBeUndefined()
  })
})
