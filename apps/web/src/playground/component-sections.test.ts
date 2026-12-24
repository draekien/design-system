import { describe, expect, it } from "vitest"
import { componentSections } from "./component-sections.ts"

const Content = () => null

describe("componentSections", () => {
  it("gives a component with no content the Code section only", () => {
    expect(componentSections("button", {})).toEqual(["code"])
  })

  it("lists the sections a component has content for, in tab order, before Code", () => {
    const content = { button: { accessibility: Content, specifications: Content } }

    expect(componentSections("button", content)).toEqual([
      "specifications",
      "accessibility",
      "code",
    ])
    expect(componentSections("chip", content)).toEqual(["code"])
  })
})
