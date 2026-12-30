import { Field } from "@base-ui/react/field"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type * as React from "react"
import { describe, expect, it, vi } from "vitest"
import { Checkbox } from "@/components/checkbox.tsx"
import { AccessibilitySections } from "../../playground/accessibility-sections.tsx"
import { checkboxAccessibility } from "./checkbox.accessibility.tsx"

describe("checkbox accessibility tab", () => {
  it("draws the four sections with its contrast ratios", () => {
    render(<AccessibilitySections accessibility={checkboxAccessibility} />)

    expect(screen.getAllByRole("region").map((region) => region.id)).toEqual([
      "use-cases",
      "interaction-style",
      "keyboard-navigation",
      "labelling-elements",
    ])
    expect(screen.getAllByText(/needs 3:1/).length).toBeGreaterThan(0)
  })
})

describe("what the checkbox accessibility tab states", () => {
  it("toggles on Space, not on Enter", async () => {
    render(<Checkbox aria-label="Accept" />)
    const box = screen.getByRole("checkbox")

    await userEvent.tab()
    await userEvent.keyboard("{Enter}")
    expect(box.getAttribute("aria-checked")).toBe("false")
    await userEvent.keyboard(" ")
    expect(box.getAttribute("aria-checked")).toBe("true")
  })

  it("submits its form on Enter", async () => {
    const handleSubmit = vi.fn((event: React.FormEvent) => event.preventDefault())
    render(
      <form onSubmit={handleSubmit}>
        <Checkbox aria-label="Accept" />
        <button type="submit">Send</button>
      </form>
    )

    await userEvent.tab()
    await userEvent.keyboard("{Enter}")

    expect(handleSubmit).toHaveBeenCalledTimes(1)
  })

  it("toggles when its label is pressed", async () => {
    render(
      <Field.Root>
        <Checkbox />
        <Field.Label>Email me</Field.Label>
      </Field.Root>
    )

    await userEvent.click(screen.getByText("Email me"))

    expect(screen.getByRole("checkbox").getAttribute("aria-checked")).toBe("true")
  })

  it("stays mixed when pressed until indeterminate is cleared", async () => {
    render(<Checkbox aria-label="All invoices" indeterminate />)

    await userEvent.click(screen.getByRole("checkbox"))

    expect(screen.getByRole("checkbox").getAttribute("aria-checked")).toBe("mixed")
  })

  it("skips a disabled box on Tab and announces it as disabled", async () => {
    render(<Checkbox aria-label="Accept" disabled />)
    const box = screen.getByRole("checkbox")

    await userEvent.tab()

    expect(document.activeElement).toBe(document.body)
    expect(box.getAttribute("aria-disabled")).toBe("true")
  })

  it("focuses a read-only box, announces it and ignores Space", async () => {
    render(<Checkbox aria-label="Accept" readOnly />)
    const box = screen.getByRole("checkbox")

    await userEvent.tab()
    await userEvent.keyboard(" ")

    expect(document.activeElement).toBe(box)
    expect(box.getAttribute("aria-readonly")).toBe("true")
    expect(box.getAttribute("aria-checked")).toBe("false")
  })

  it("is invalid and described by its Field.Error and Field.Description", () => {
    render(
      <Field.Root invalid>
        <Checkbox />
        <Field.Label>Accept</Field.Label>
        <Field.Description>Sent with the invoice.</Field.Description>
        <Field.Error match>Check the box.</Field.Error>
      </Field.Root>
    )
    const box = screen.getByRole("checkbox")
    const described = (box.getAttribute("aria-describedby") ?? "")
      .split(" ")
      .map((id) => document.getElementById(id)?.textContent)

    expect(box.getAttribute("aria-invalid")).toBe("true")
    expect(described).toContain("Check the box.")
    expect(described).toContain("Sent with the invoice.")
  })

  it("fades the mark in without drawing it under reduced motion", () => {
    const { container } = render(<Checkbox aria-label="Accept" />)
    const mark = container.querySelector("path")

    expect(mark?.classList.contains("motion-reduce:[stroke-dashoffset:0]")).toBe(true)
    expect(mark?.classList.contains("motion-reduce:transition-opacity")).toBe(true)
  })
})
