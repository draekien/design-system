import { describe, expect, it } from "vitest"
import { sectionContent } from "./component-content.ts"
import { componentSections, sectionPresence } from "./component-sections.ts"

describe("componentSections", () => {
  it("gives a component with no content the Code section only", () => {
    expect(componentSections("button", {})).toEqual(["code"])
  })

  it("gives button Specifications, Guidelines and Accessibility tabs", () => {
    expect(componentSections("button")).toEqual([
      "specifications",
      "guidelines",
      "accessibility",
      "code",
    ])
  })

  it("lists the sections a component has content for, in tab order, before Code", () => {
    const presence = { button: ["accessibility", "specifications"] } as const

    expect(componentSections("button", presence)).toEqual([
      "specifications",
      "accessibility",
      "code",
    ])
    expect(componentSections("chip", presence)).toEqual(["code"])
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
