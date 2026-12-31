import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { RelativeTime } from "@/components/relative-time.tsx"
import { tokensOf } from "../../playground/specification-nav.ts"
import { missingClasses, registrySource, sourcedClasses } from "../section-testing.ts"
import {
  narrowFormClass,
  relativeTimeSpecification,
  relativeTimeStates,
  relativeTimeUnits,
} from "./relative-time.specifications.tsx"
import { now } from "./relative-time-data.ts"

const source = registrySource("components/relative-time.tsx")

const day = 24 * 60 * 60

function textAt(secondsAgo: number): string {
  const dateTime = new Date(Date.parse(now) - secondsAgo * 1000).toISOString()
  const { container, unmount } = render(<RelativeTime dateTime={dateTime} now={now} />)
  const text = container.querySelector("[data-abbreviation=long]")?.textContent ?? ""
  unmount()
  return text
}

describe("relative time specifications", () => {
  it("lists only classes the registry source holds", () => {
    expect(missingClasses(sourcedClasses(relativeTimeSpecification), source)).toEqual([])
  })

  it("lists each state's source strings", () => {
    for (const { from } of relativeTimeStates) {
      for (const text of from) {
        expect(source).toContain(text)
      }
    }
  })

  it("lists every unit the component writes, in order", () => {
    expect([...source.matchAll(/unit: "(\w+)"/g)].map((match) => match[1])).toEqual(
      relativeTimeUnits.map(({ name }) => name.toLowerCase())
    )
  })

  it.each(relativeTimeUnits)("draws the $name row in that unit", ({ name, Specimen }) => {
    const { container } = render(<Specimen />)

    expect(container.querySelector("[data-abbreviation=long]")?.textContent).toContain(
      name.toLowerCase()
    )
  })

  it.each([
    [59 * 60, "59 minutes ago"],
    [60 * 60, "1 hour ago"],
    [23 * 60 * 60, "23 hours ago"],
    [day, "1 day ago"],
    [6 * day, "6 days ago"],
    [7 * day, "1 week ago"],
    [31 * day, "4 weeks ago"],
    [32 * day, "1 month ago"],
    [375 * day - 1, "12 months ago"],
    [376 * day, "1 year ago"],
  ])("writes %i seconds ago as %s", (seconds, text) => {
    expect(textAt(seconds)).toBe(text)
  })

  it("puts the anatomy classes on the rendered time", () => {
    const { container } = render(<RelativeTime dateTime={now} now={now} />)

    expect(container.querySelector("time")?.className.split(" ")).toEqual(
      expect.arrayContaining([...sourcedClasses(relativeTimeSpecification)])
    )
  })

  it("forces the narrow form with the classes an abbreviated row fact uses", () => {
    const list = registrySource("components/list.tsx")
    for (const name of narrowFormClass.split(" ")) {
      expect(list).toContain(`@max-abbreviate:${name}`)
    }
  })

  it("has no Tokens section", () => {
    expect(tokensOf("relative-time")).toBeUndefined()
  })
})
