import { Field } from "@base-ui/react/field"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Switch } from "@/components/switch.tsx"

describe("Switch", () => {
  it("turns on when clicked and reports the next value", async () => {
    const onCheckedChange = vi.fn()
    render(<Switch aria-label="Email me when assigned" onCheckedChange={onCheckedChange} />)

    const control = screen.getByRole("switch", { name: "Email me when assigned" })
    await userEvent.click(control)

    expect(onCheckedChange).toHaveBeenCalledWith(true, expect.anything())
    expect(control.getAttribute("aria-checked")).toBe("true")
  })

  it.each(["{ }", "{Enter}"])("toggles from the keyboard with %s", async (key) => {
    render(<Switch aria-label="Email me when assigned" defaultChecked />)

    await userEvent.tab()
    await userEvent.keyboard(key)

    expect(screen.getByRole("switch").getAttribute("aria-checked")).toBe("false")
  })

  it("ignores presses while pending and is busy", async () => {
    const onCheckedChange = vi.fn()
    render(<Switch aria-label="Watch" pending onCheckedChange={onCheckedChange} />)

    const control = screen.getByRole("switch", { name: "Watch" })
    await userEvent.click(control)

    expect(onCheckedChange).not.toHaveBeenCalled()
    expect(control.getAttribute("aria-checked")).toBe("false")
    expect(control.getAttribute("aria-busy")).toBe("true")
    expect(control.getAttribute("aria-readonly")).toBeNull()
  })

  it("draws a spinner hidden from screen readers only while pending", () => {
    const { rerender } = render(<Switch aria-label="Watch" pending />)
    const spinner = screen.getByRole("switch").querySelector('[data-slot="spinner"]')
    expect(spinner?.getAttribute("aria-hidden")).toBe("true")
    expect(spinner?.classList.contains("size-2.5")).toBe(true)

    rerender(<Switch aria-label="Watch" />)
    expect(screen.getByRole("switch").querySelector('[data-slot="spinner"]')).toBeNull()
  })

  it.each([
    { state: "disabled", props: { disabled: true } },
    { state: "read-only", props: { readOnly: true } },
  ])("does not toggle while $state", async ({ props }) => {
    const onCheckedChange = vi.fn()
    render(<Switch aria-label="Watch" onCheckedChange={onCheckedChange} {...props} />)

    await userEvent.click(screen.getByRole("switch"))

    expect(onCheckedChange).not.toHaveBeenCalled()
  })

  it("draws a lock only while read-only, hidden from screen readers", () => {
    const { rerender } = render(<Switch aria-label="Watch" readOnly />)
    const lock = screen.getByRole("switch").querySelector('[data-slot="switch-lock"]')
    expect(lock?.getAttribute("aria-hidden")).toBe("true")
    expect(screen.getByRole("switch").getAttribute("aria-readonly")).toBe("true")

    rerender(<Switch aria-label="Watch" />)
    expect(screen.getByRole("switch").querySelector('[data-slot="switch-lock"]')).toBeNull()
  })

  it("takes its name from aria-label rather than the label around it", () => {
    render(
      // biome-ignore lint/a11y/noLabelWithoutControl: Switch renders the control
      <label>
        <Switch aria-label="Watch lease.pdf" />
        lease.pdf
      </label>
    )

    expect(screen.getByRole("switch", { name: "Watch lease.pdf" })).toBeDefined()
  })

  it("takes its name from a Field label, not from its On or Off", () => {
    render(
      <Field.Root>
        <Field.Label>
          <Switch defaultChecked />
          Email me a weekly summary
        </Field.Label>
      </Field.Root>
    )

    expect(screen.getByRole("switch", { name: "Email me a weekly summary" })).toBeDefined()
  })

  it("is described by the reason a disabled setting cannot change", () => {
    render(
      <Field.Root disabled>
        <Field.Label>
          Email me when a record is deleted
          <Switch />
        </Field.Label>
        <Field.Description>Your admin turned this off for the workspace.</Field.Description>
      </Field.Root>
    )

    const control = screen.getByRole("switch", { name: "Email me when a record is deleted" })
    expect(control).toHaveProperty("ariaDisabled", "true")
    const describedBy = control.getAttribute("aria-describedby") ?? ""
    expect(document.getElementById(describedBy)?.textContent).toBe(
      "Your admin turned this off for the workspace."
    )
  })
})
