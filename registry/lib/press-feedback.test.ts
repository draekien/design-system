import { fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import * as React from "react"
import { describe, expect, it } from "vitest"
import { pressFeedback } from "@/lib/press-feedback.ts"

function renderControl(tag: "button" | "a", props: Record<string, unknown> = {}): HTMLElement {
  render(
    React.createElement(
      tag,
      { ...pressFeedback, ...props, "data-testid": "control" },
      React.createElement("span", { "data-slot": "press-layer" }),
      "Save"
    )
  )
  const control = screen.getByTestId("control")
  Object.defineProperties(control, { offsetWidth: { value: 100 }, offsetHeight: { value: 40 } })
  control.getBoundingClientRect = () => new DOMRect(0, 0, 100, 40)
  return control
}

const isPressed = (control: HTMLElement) => control.hasAttribute("data-pressing")

const disk = (control: HTMLElement) => control.querySelector<HTMLElement>("[data-slot=press-disk]")

describe("pressFeedback", () => {
  it("grows a disk from the pointer and releases with it", async () => {
    const control = renderControl("button")
    const user = userEvent.setup()

    await user.pointer({
      keys: "[MouseLeft>]",
      target: control,
      coords: { clientX: 90, clientY: 20 },
    })
    expect(isPressed(control)).toBe(true)
    expect(disk(control)?.style.left).toBe("90px")
    expect(Number(control.style.getPropertyValue("--press-x"))).toBeGreaterThan(0)

    await user.pointer({ keys: "[/MouseLeft]", target: document.body })
    expect(isPressed(control)).toBe(false)
  })

  it("stays pressed while the pointer is held, though focus moves to what the press opened", async () => {
    const control = renderControl("button")
    const user = userEvent.setup()

    await user.pointer({ keys: "[MouseLeft>]", target: control })
    fireEvent.blur(control)
    expect(isPressed(control)).toBe(true)

    await user.pointer({ keys: "[/MouseLeft]", target: document.body })
    expect(isPressed(control)).toBe(false)
  })

  it("ignores every button but the primary one", async () => {
    const control = renderControl("button")

    await userEvent.pointer({ keys: "[MouseRight>]", target: control })

    expect(isPressed(control)).toBe(false)
  })

  it("presses from the middle for a key until that key is released", async () => {
    const control = renderControl("button")
    const user = userEvent.setup()
    control.focus()

    await user.keyboard("{Enter>}")
    expect(disk(control)?.style.left).toBe("50px")
    await user.keyboard("a")
    expect(isPressed(control)).toBe(true)
    await user.keyboard("{/Enter}")
    expect(isPressed(control)).toBe(false)
  })

  it("presses a link with Enter and not with Space, which does not open it", async () => {
    const control = renderControl("a", { href: "#a" })
    control.focus()

    await userEvent.keyboard("[Space>]")
    expect(isPressed(control)).toBe(false)
    await userEvent.keyboard("{Enter>}")
    expect(isPressed(control)).toBe(true)
  })

  it("presses no control marked data-disabled", async () => {
    const control = renderControl("button", { "data-disabled": "" })

    await userEvent.pointer({ keys: "[MouseLeft>]", target: control })

    expect(isPressed(control)).toBe(false)
  })
})
