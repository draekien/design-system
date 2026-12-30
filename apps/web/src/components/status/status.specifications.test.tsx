import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { StatusMedia } from "@/components/status.tsx"
import { tokensOf } from "../../playground/specification-nav.ts"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import { statusFills, statusSpecification, statusStates } from "./status.specifications.tsx"

const source = registrySource("components/status.tsx")

function classesOf(container: HTMLElement, slot: string): string {
  return container.querySelector(`[data-slot=${slot}]`)?.className ?? ""
}

describe("status specifications", () => {
  it("lists only classes the registry source holds", () => {
    expect(missingClasses(sourcedClasses(statusSpecification), source)).toEqual([])
  })

  it("lists each state's source strings", () => {
    const sources = registrySource("components/status.tsx", "components/list.tsx")
    for (const { from } of statusStates) {
      for (const text of from) {
        expect(sources).toContain(text)
      }
    }
  })

  it("lists the fills the component takes", () => {
    const fills = /const dotFill = \{([\s\S]*?)\n\} as const/.exec(source)?.[1] ?? ""

    expect([...fills.matchAll(/^ {2}(\w+):/gm)].map((match) => match[1])).toEqual(
      statusFills.map(({ fill }) => fill)
    )
  })

  it.each(statusFills)("draws the $fill dot in its listed color", ({ fill, dot }) => {
    const { container } = render(<StatusMedia fill={fill} />)
    const classes = classesOf(container, "status-media").split(" ")

    expect(classes).toContain("size-2.5")
    expect(classes).toContain("rounded-full")
    expect(classes).toContain("border-(length:--status-media-ring)")
    expect(classes.includes("text-muted-foreground")).toBe(dot === "text-muted-foreground")
  })

  it("puts each anatomy class on the rendered part", () => {
    const { Specimen } = statusStates[0]
    const { container } = render(<Specimen />)

    expect(classesOf(container, "status").split(" ")).toContain("gap-related")
    expect(classesOf(container, "status-name").split(" ")).toContain("truncate")
    expect(classesOf(container, "status-description").split(" ")).toEqual(
      expect.arrayContaining(["grow", "basis-0", "truncate", "text-muted-foreground"])
    )
  })

  it("lists the ring token in the Tokens section", () => {
    expect(Object.keys(tokensOf("status") ?? {})).toEqual(["ring"])
  })
})
