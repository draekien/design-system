import { describe, expect, it } from "vitest"
import { sectionContent } from "./component-content.ts"
import { componentSections, sectionPresence } from "./component-sections.ts"
import { componentItems } from "./registry-items.ts"

describe("componentSections", () => {
  it("gives a component with no content the Code and Changelog sections only", () => {
    expect(componentSections("button", {})).toEqual(["code", "changelog"])
  })

  it.each(componentItems.map(({ name }) => name))(
    "gives %s Specifications, Guidelines and Accessibility tabs",
    (name) => {
      expect(componentSections(name)).toEqual([
        "specifications",
        "guidelines",
        "accessibility",
        "code",
        "changelog",
      ])
    }
  )

  it("lists the sections a component has content for, in tab order, before Code and Changelog", () => {
    const presence = { button: ["accessibility", "specifications"] } as const

    expect(componentSections("button", presence)).toEqual([
      "specifications",
      "accessibility",
      "code",
      "changelog",
    ])
    expect(componentSections("chip", presence)).toEqual(["code", "changelog"])
  })

  it("lists a tab for exactly the content each component has written", () => {
    const tabs = (entries: ReadonlyArray<readonly [string, ReadonlyArray<string>]>) =>
      Object.fromEntries(entries.map(([name, sections]) => [name, [...sections].sort()]))

    expect(
      tabs(Object.entries(sectionPresence).map(([name, sections]) => [name, sections ?? []]))
    ).toEqual(
      tabs(
        Object.entries(sectionContent).map(([name, content]) => [name, Object.keys(content ?? {})])
      )
    )
  })
})
