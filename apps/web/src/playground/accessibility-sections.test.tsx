import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { type Accessibility, accessibilityNav } from "../components/accessibility.ts"
import { AccessibilitySections } from "./accessibility-sections.tsx"

const still: Accessibility = {
  cases: ["Read the amount"],
  topics: [
    {
      title: "Color contrast",
      body: "Text needs 4.5:1 and a mark needs 3:1.",
      examples: [
        {
          Specimen: () => <span>$40</span>,
          text: null,
          measures: [
            { term: "Text", foreground: "foreground", background: "background" },
            { term: "Mark", foreground: "foreground", background: "background" },
          ],
        },
      ],
    },
  ],
  labelling: {
    body: "It is read as text.",
    examples: [{ role: "text", name: "$40", Specimen: () => <span>$40</span> }],
  },
}

const pressable: Accessibility = {
  ...still,
  keyboard: { keys: [{ keys: "Space", action: "Turn it on or off" }], notes: [] },
}

describe("AccessibilitySections", () => {
  it("leaves out Keyboard navigation for a component that takes no focus", () => {
    render(<AccessibilitySections accessibility={still} />)

    expect(screen.queryByRole("heading", { name: "Keyboard navigation" })).toBeNull()
    expect(accessibilityNav(still).map(({ label }) => label)).toEqual([
      "Use cases",
      "Interaction & style",
      "Labeling elements",
    ])
  })

  it("draws Keyboard navigation for a component with keys", () => {
    render(<AccessibilitySections accessibility={pressable} />)

    expect(screen.getByRole("table", { name: "Keyboard navigation" })).toBeDefined()
    expect(accessibilityNav(pressable).map(({ id }) => id)).toContain("keyboard-navigation")
  })

  it("holds text to 4.5:1 and a mark to 3:1", () => {
    render(<AccessibilitySections accessibility={still} />)

    expect(screen.getByText(/^Text .*needs 4\.5:1$/)).toBeDefined()
    expect(screen.getByText(/^Mark .*needs 3:1$/)).toBeDefined()
  })

  it("tags content with no role as text", () => {
    render(<AccessibilitySections accessibility={still} />)

    expect(screen.getByText("text · “$40”")).toBeDefined()
  })
})
