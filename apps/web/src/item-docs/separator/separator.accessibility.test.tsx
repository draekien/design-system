import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { Separator } from "@/components/separator.tsx"
import { AccessibilitySections } from "../../playground/accessibility-sections.tsx"
import { separatorAccessibility } from "./separator.accessibility.tsx"

describe("separator accessibility tab", () => {
  it("draws three sections, with none for the keyboard", () => {
    render(<AccessibilitySections accessibility={separatorAccessibility} />)

    expect(screen.getAllByRole("region").map((region) => region.id)).toEqual([
      "use-cases",
      "interaction-style",
      "labelling-elements",
    ])
  })
})

describe("what the separator accessibility tab states", () => {
  it("takes no focus", async () => {
    render(<Separator />)

    await userEvent.tab()

    expect(document.activeElement).toBe(document.body)
  })
})
