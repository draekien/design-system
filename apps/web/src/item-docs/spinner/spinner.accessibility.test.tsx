import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Spinner } from "@/components/spinner.tsx"
import { Switch } from "@/components/switch.tsx"
import { AccessibilitySections } from "../../playground/accessibility-sections.tsx"
import { spinnerAccessibility } from "./spinner.accessibility.tsx"

describe("spinner accessibility tab", () => {
  it("draws three sections, with none for the keyboard", () => {
    render(<AccessibilitySections accessibility={spinnerAccessibility} />)

    expect(screen.getAllByRole("region").map((region) => region.id)).toEqual([
      "use-cases",
      "interaction-style",
      "labelling-elements",
    ])
  })
})

describe("what the spinner accessibility tab states", () => {
  it("is hidden from screen readers, so an aria-label on it is never read", () => {
    render(<Spinner aria-label="Saving" data-testid="spinner" />)

    expect(screen.getByTestId("spinner").getAttribute("aria-hidden")).toBe("true")
    expect(screen.queryByRole("generic", { name: "Saving" })).toBeNull()
  })

  it("takes no focus", async () => {
    render(<Spinner />)

    await userEvent.tab()

    expect(document.activeElement).toBe(document.body)
  })

  it("turns only where motion is allowed, and keeps both rings drawn", () => {
    render(<Spinner data-testid="spinner" />)

    const track = screen.getByTestId("spinner")
    expect(track.classList.contains("border-2")).toBe(true)
    expect(track.firstElementChild?.classList.contains("motion-safe:animate-spin")).toBe(true)
  })

  it("keeps a pending switch named, busy and focused, and ignores its press", async () => {
    const handleChange = vi.fn()
    render(<Switch aria-label="Email reminders" pending onCheckedChange={handleChange} />)
    const control = screen.getByRole("switch", { name: "Email reminders" })

    await userEvent.tab()
    await userEvent.keyboard(" ")

    expect(document.activeElement).toBe(control)
    expect(control.getAttribute("aria-busy")).toBe("true")
    expect(control.getAttribute("aria-checked")).toBe("false")
    expect(handleChange).not.toHaveBeenCalled()
  })
})
