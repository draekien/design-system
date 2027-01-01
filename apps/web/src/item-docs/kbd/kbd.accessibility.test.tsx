import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { AccessibilitySections } from "../../playground/accessibility-sections.tsx"
import { kbdAccessibility } from "./kbd.accessibility.tsx"
import { CommandK } from "./kbd-parts.specifications.tsx"

describe("kbd accessibility tab", () => {
  it("draws three sections, with none for the keyboard", () => {
    render(<AccessibilitySections accessibility={kbdAccessibility} />)

    expect(screen.getAllByRole("region").map((region) => region.id)).toEqual([
      "use-cases",
      "interaction-style",
      "labelling-elements",
    ])
  })
})

describe("what the kbd accessibility tab states", () => {
  it("takes no focus", async () => {
    render(<CommandK />)

    await userEvent.tab()

    expect(document.activeElement).toBe(document.body)
  })
})
