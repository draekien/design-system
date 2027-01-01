import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { Label } from "@/components/label.tsx"
import { AccessibilitySections } from "../../playground/accessibility-sections.tsx"
import { labelAccessibility } from "./label.accessibility.tsx"

describe("label accessibility tab", () => {
  it("draws three sections, with none for the keyboard", () => {
    render(<AccessibilitySections accessibility={labelAccessibility} />)

    expect(screen.getAllByRole("region").map((region) => region.id)).toEqual([
      "use-cases",
      "interaction-style",
      "labelling-elements",
    ])
  })
})

describe("what the label accessibility tab states", () => {
  it("takes no focus", async () => {
    render(<Label>Reference</Label>)

    await userEvent.tab()

    expect(document.activeElement).toBe(document.body)
  })
})
