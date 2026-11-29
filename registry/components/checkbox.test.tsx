import { Field } from "@base-ui/react/field"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Checkbox, checkboxCascadeClass } from "@/components/checkbox.tsx"

describe("Checkbox", () => {
  it("toggles when clicked and reports the next value", async () => {
    const onCheckedChange = vi.fn()
    render(<Checkbox aria-label="Accept the terms" onCheckedChange={onCheckedChange} />)

    const checkbox = screen.getByRole("checkbox", { name: "Accept the terms" })
    await userEvent.click(checkbox)

    expect(onCheckedChange).toHaveBeenCalledWith(true, expect.anything())
    expect(checkbox.getAttribute("aria-checked")).toBe("true")
  })

  it("reports mixed while indeterminate", () => {
    render(<Checkbox aria-label="Select group" checked={false} indeterminate />)

    expect(screen.getByRole("checkbox").getAttribute("aria-checked")).toBe("mixed")
  })

  it.each([
    { state: "disabled", props: { disabled: true } },
    { state: "read-only", props: { readOnly: true } },
  ])("does not toggle while $state", async ({ props }) => {
    const onCheckedChange = vi.fn()
    render(<Checkbox aria-label="Accept the terms" onCheckedChange={onCheckedChange} {...props} />)

    await userEvent.click(screen.getByRole("checkbox"))

    expect(onCheckedChange).not.toHaveBeenCalled()
  })

  it("takes its name from a Field label", () => {
    render(
      <Field.Root>
        <Checkbox />
        <Field.Label>Email me a weekly summary</Field.Label>
      </Field.Root>
    )

    expect(screen.getByRole("checkbox", { name: "Email me a weekly summary" })).toBeDefined()
  })
})

describe("checkboxCascadeClass", () => {
  it("returns no class for a checkbox outside the cascade", () => {
    expect(checkboxCascadeClass(-1)).toBeUndefined()
  })

  it("delays each row one step more, up to six steps", () => {
    expect(checkboxCascadeClass(0)).toBe("[--checkbox-delay:var(--checkbox-cascade-step)]")
    expect(checkboxCascadeClass(2)).toBe("[--checkbox-delay:calc(var(--checkbox-cascade-step)*3)]")
    expect(checkboxCascadeClass(40)).toBe(checkboxCascadeClass(5))
  })
})
