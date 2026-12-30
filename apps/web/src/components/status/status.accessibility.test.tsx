import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { AccessibilitySections } from "../../playground/accessibility-sections.tsx"
import { statusAccessibility } from "./status.accessibility.tsx"
import { DotRow, State } from "./status-parts.specifications.tsx"

describe("status accessibility tab", () => {
  it("draws its sections without keyboard navigation", () => {
    render(<AccessibilitySections accessibility={statusAccessibility} />)

    expect(screen.getAllByRole("region").map((region) => region.id)).toEqual([
      "use-cases",
      "interaction-style",
      "labelling-elements",
    ])
  })
})

describe("what the status accessibility tab states", () => {
  it("hides the dot and gives the status no role", () => {
    const { container } = render(<State fill="half" name="In review" />)

    expect(container.querySelector("[data-slot=status-media]")?.getAttribute("aria-hidden")).toBe(
      "true"
    )
    expect(container.querySelector("[data-slot=status]")?.getAttribute("role")).toBeNull()
  })

  it("takes no focus", async () => {
    render(<State fill="half" name="In review" description="since 3 Oct" />)

    await userEvent.tab()

    expect(document.activeElement).toBe(document.body)
  })

  it("draws a dashed ring only for the empty dot", () => {
    const { container } = render(
      <>
        <State fill="none" name="Draft" />
        <State fill="half" name="In review" />
        <State fill="full" name="Approved" />
      </>
    )
    const dots = [...container.querySelectorAll("[data-slot=status-media]")]

    expect(dots.map((dot) => dot.classList.contains("border-dashed"))).toEqual([true, false, false])
    expect(dots[2]?.classList.contains("bg-current")).toBe(true)
  })

  it("keeps a truncated description and a dot's hidden name in the text", () => {
    render(<DotRow fill="half" state="In review" record="INV-2041" />)

    expect(screen.getByText("In review").dataset.abbreviation).toBe("long")
    expect(screen.getByRole("link").textContent).toContain("In review")
  })
})
