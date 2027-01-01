import { Field } from "@base-ui/react/field"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import * as React from "react"
import { describe, expect, it } from "vitest"
import { Checkbox } from "@/components/checkbox.tsx"
import { Label } from "@/components/label.tsx"

describe("Label", () => {
  it("names the control its htmlFor points at and focuses it on a press", async () => {
    function Amount() {
      const id = React.useId()
      return (
        <>
          <Label htmlFor={id}>Amount</Label>
          <input id={id} />
        </>
      )
    }
    render(<Amount />)

    await userEvent.click(screen.getByText("Amount"))

    expect(document.activeElement).toBe(screen.getByRole("textbox", { name: "Amount" }))
  })

  it("names and toggles a checkbox inside it", async () => {
    render(
      <Label>
        <Checkbox />
        Email me
      </Label>
    )

    await userEvent.click(screen.getByText("Email me"))

    expect(screen.getByRole("checkbox", { name: "Email me" }).getAttribute("aria-checked")).toBe(
      "true"
    )
  })

  it("is wired and marked disabled by a Field.Label that renders it", () => {
    render(
      <Field.Root disabled>
        <Field.Label render={<Label />}>Reference</Field.Label>
        <Field.Control />
      </Field.Root>
    )

    const label = screen.getByText("Reference")
    expect(label.getAttribute("data-slot")).toBe("label")
    expect(label.hasAttribute("data-disabled")).toBe(true)
    expect(screen.getByRole("textbox", { name: "Reference" })).toBeDefined()
  })
})
