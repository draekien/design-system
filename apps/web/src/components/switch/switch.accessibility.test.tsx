import { Field } from "@base-ui/react/field"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type * as React from "react"
import { describe, expect, it, vi } from "vitest"
import { Switch } from "@/components/switch.tsx"
import { AccessibilitySections } from "../../playground/accessibility-sections.tsx"
import { switchAccessibility } from "./switch.accessibility.tsx"

describe("switch accessibility tab", () => {
  it("draws the four sections and prints the failing thumb ratio", () => {
    render(<AccessibilitySections accessibility={switchAccessibility} />)

    expect(screen.getAllByRole("region").map((region) => region.id)).toEqual([
      "use-cases",
      "interaction-style",
      "keyboard-navigation",
      "labelling-elements",
    ])
    expect(screen.getByText(/^Mark 2\.\d\d:1 light/)).toBeDefined()
  })
})

describe("what the switch accessibility tab states", () => {
  it.each([" ", "{Enter}"])("toggles on %j without submitting its form", async (key) => {
    const handleSubmit = vi.fn((event: React.FormEvent) => event.preventDefault())
    render(
      <form onSubmit={handleSubmit}>
        <Switch aria-label="Watch" />
        <button type="submit">Send</button>
      </form>
    )

    await userEvent.tab()
    await userEvent.keyboard(key)

    expect(screen.getByRole("switch").getAttribute("aria-checked")).toBe("true")
    expect(handleSubmit).not.toHaveBeenCalled()
  })

  it("is busy while pending, keeps focus, ignores keys and hides its spinner", async () => {
    render(<Switch aria-label="Watch" pending />)
    const control = screen.getByRole("switch")

    await userEvent.tab()
    await userEvent.keyboard(" ")
    await userEvent.keyboard("{Enter}")

    expect(document.activeElement).toBe(control)
    expect(control.getAttribute("aria-busy")).toBe("true")
    expect(control.getAttribute("aria-checked")).toBe("false")
    expect(control.querySelector("[data-slot=spinner]")?.getAttribute("aria-hidden")).toBe("true")
  })

  it("skips a disabled switch on Tab and announces it as disabled", async () => {
    render(<Switch aria-label="Watch" disabled />)

    await userEvent.tab()

    expect(document.activeElement).toBe(document.body)
    expect(screen.getByRole("switch").getAttribute("aria-disabled")).toBe("true")
  })

  it("focuses a read-only switch, ignores keys and is described by its reason", async () => {
    render(
      <Field.Root>
        <Field.Label>
          Watch
          <Switch readOnly />
        </Field.Label>
        <Field.Description>Only the owner can change this.</Field.Description>
      </Field.Root>
    )
    const control = screen.getByRole("switch", { name: "Watch" })

    await userEvent.tab()
    await userEvent.keyboard(" ")
    await userEvent.keyboard("{Enter}")

    expect(document.activeElement).toBe(control)
    expect(control.getAttribute("aria-readonly")).toBe("true")
    expect(control.getAttribute("aria-checked")).toBe("false")
    const describedBy = control.getAttribute("aria-describedby") ?? ""
    expect(document.getElementById(describedBy)?.textContent).toBe(
      "Only the owner can change this."
    )
  })
})
