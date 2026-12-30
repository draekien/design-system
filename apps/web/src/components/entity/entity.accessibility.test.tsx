import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { AccessibilitySections } from "../../playground/accessibility-sections.tsx"
import { entityAccessibility } from "./entity.accessibility.tsx"
import { Named, Pictured } from "./entity-parts.specifications.tsx"

describe("entity accessibility tab", () => {
  it("draws its sections without keyboard navigation", () => {
    render(<AccessibilitySections accessibility={entityAccessibility} />)

    expect(screen.getAllByRole("region").map((region) => region.id)).toEqual([
      "use-cases",
      "interaction-style",
      "labelling-elements",
    ])
  })
})

describe("what the entity accessibility tab states", () => {
  it("hides the media and its picture, and gives the entity no role", () => {
    const { container } = render(
      <a href="#mira">
        <Pictured />
      </a>
    )

    expect(container.querySelector("[data-slot=avatar]")?.getAttribute("aria-hidden")).toBe("true")
    expect(container.querySelector("[data-slot=entity]")?.getAttribute("role")).toBeNull()
    expect(screen.getByRole("link", { name: "Mira Okafor" })).toBeDefined()
  })

  it("takes no focus", async () => {
    render(<Named name="Priya Shah" initials="PS" description="Finance" />)

    await userEvent.tab()

    expect(document.activeElement).toBe(document.body)
  })

  it("keeps a truncated name and description in the text", () => {
    render(<Named name="Priya Shah" initials="PS" description="Finance" className="w-10" />)

    expect(screen.getByText("Priya Shah").className).toContain("truncate")
    expect(screen.getByText("Finance").className).toContain("truncate")
  })
})
