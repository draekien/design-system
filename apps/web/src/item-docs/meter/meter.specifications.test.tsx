import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { tokensOf } from "../../playground/specification-nav.ts"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import { barDroppedClass, meterSpecification, meterStates } from "./meter.specifications.tsx"
import { Paid } from "./meter-parts.specifications.tsx"

const source = registrySource("components/meter.tsx")

function classesOf(element: Element | null | undefined): ReadonlyArray<string> {
  return element?.className.split(" ") ?? []
}

describe("meter specifications", () => {
  it("lists only classes the registry source holds", () => {
    expect(missingClasses(sourcedClasses(meterSpecification), source)).toEqual([])
  })

  it("lists each state's source strings", () => {
    for (const { from } of meterStates) {
      for (const text of from) {
        expect(source).toContain(text)
      }
    }
  })

  it("lists the settings the component takes", () => {
    expect(source).toContain('Omit<BaseMeter.Root.Props, "children" | "locale">')
    expect(source).toContain("locale?: Intl.LocalesArgument")
    expect(meterSpecification.configurations?.map(({ setting }) => setting)).toEqual([
      "Range",
      "Format",
      "Locale",
      "Spoken value",
    ])
  })

  it("puts each part's classes on the rendered meter", () => {
    const { container } = render(<Paid />)
    const root = container.querySelector("[data-slot=meter]")
    const track = root?.children[0]

    expect(classesOf(root)).toContain("gap-related")
    expect(classesOf(track)).toEqual(
      expect.arrayContaining(["w-16", "h-1.5", "rounded-full", "bg-muted"])
    )
    expect(classesOf(track?.firstElementChild)).toEqual(
      expect.arrayContaining(["h-full", "bg-foreground/70"])
    )
    expect(classesOf(root?.children[1])).toEqual(
      expect.arrayContaining(["min-w-(--meter-value-min)", "text-end", "text-xs", "tabular-nums"])
    )
  })

  it("forces the dropped bar with the class an abbreviated row fact uses", () => {
    expect(registrySource("components/list.tsx")).toContain(`@max-abbreviate:${barDroppedClass}`)
  })

  it("lists the value width token in the Tokens section", () => {
    expect(Object.keys(tokensOf("meter") ?? {})).toEqual(["value-min"])
  })
})
