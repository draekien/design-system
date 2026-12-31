import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { Figure } from "@/components/figure.tsx"
import { AccessibilitySections } from "../../playground/accessibility-sections.tsx"
import { figureAccessibility } from "./figure.accessibility.tsx"

describe("figure accessibility tab", () => {
  it("draws three sections, with no keyboard table", () => {
    render(<AccessibilitySections accessibility={figureAccessibility} />)

    expect(screen.getAllByRole("region").map((region) => region.id)).toEqual([
      "use-cases",
      "interaction-style",
      "labelling-elements",
    ])
  })
})

describe("what the figure accessibility tab states", () => {
  it("takes no focus", async () => {
    render(<Figure value={3150} />)

    await userEvent.tab()

    expect(document.activeElement).toBe(document.body)
  })

  it("hides only the compact form from screen readers", () => {
    render(<Figure value={128_400} />)

    expect(screen.getByText("128K").getAttribute("aria-hidden")).toBe("true")
    expect(screen.getByText("128,400").hasAttribute("aria-hidden")).toBe(false)
  })

  it("sets no color and never wraps", () => {
    const { container } = render(<Figure value={3150} />)

    expect(container.querySelector("data")?.className).toBe(
      "ms-auto whitespace-nowrap tabular-nums"
    )
  })
})
