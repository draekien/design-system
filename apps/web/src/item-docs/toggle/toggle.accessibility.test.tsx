import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { Toggle } from "@/components/toggle.tsx"
import { AccessibilitySections } from "../../playground/accessibility-sections.tsx"
import { toggleAccessibility } from "./toggle.accessibility.tsx"

describe("toggle accessibility tab", () => {
  it("draws the four sections", () => {
    render(<AccessibilitySections accessibility={toggleAccessibility} />)

    expect(screen.getAllByRole("region").map((region) => region.id)).toEqual([
      "use-cases",
      "interaction-style",
      "keyboard-navigation",
      "labelling-elements",
    ])
  })
})

describe("what the toggle accessibility tab states", () => {
  it("skips a disabled toggle on Tab", async () => {
    render(<Toggle disabled>Bold</Toggle>)

    await userEvent.tab()

    expect(document.activeElement).toBe(document.body)
  })
})
