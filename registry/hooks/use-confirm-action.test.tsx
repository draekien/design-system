import { act, fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type * as React from "react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { Button } from "@/components/button.tsx"
import { type UseConfirmActionOptions, useConfirmAction } from "@/hooks/use-confirm-action.ts"

afterEach(() => {
  vi.useRealTimers()
})

function VoidButton(
  options: Partial<UseConfirmActionOptions> & Pick<UseConfirmActionOptions, "onConfirm">
): React.ReactElement {
  const confirm = useConfirmAction({ verb: "void", question: "Void 2 invoices?", ...options })
  return (
    <Button variant="destructive" {...confirm}>
      Void
    </Button>
  )
}

describe("useConfirmAction", () => {
  it("asks on the first press and runs its action on the second", async () => {
    const onConfirm = vi.fn()
    render(<VoidButton onConfirm={onConfirm} />)

    await userEvent.click(screen.getByRole("button", { name: "Void" }))
    expect(onConfirm).not.toHaveBeenCalled()
    expect(screen.getByRole("status").textContent).toBe("Void 2 invoices?")

    await userEvent.click(screen.getByRole("button", { name: "Confirm void" }))
    expect(onConfirm).toHaveBeenCalledOnce()
    expect(screen.getByRole("button", { name: "Void" })).toBeDefined()
  })

  it("stops asking when Esc is pressed, and does not pass Esc on", async () => {
    const onKeyDown = vi.fn()
    render(
      // biome-ignore lint/a11y/noStaticElementInteractions: the test listens for Esc reaching a parent such as a dialog
      <div onKeyDown={onKeyDown}>
        <VoidButton onConfirm={vi.fn()} />
      </div>
    )

    await userEvent.click(screen.getByRole("button", { name: "Void" }))
    await userEvent.keyboard("{Escape}")

    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Void" }))
    expect(onKeyDown).not.toHaveBeenCalledWith(expect.objectContaining({ key: "Escape" }))
  })

  it("passes Esc on while it is not asking", async () => {
    const onKeyDown = vi.fn()
    render(
      // biome-ignore lint/a11y/noStaticElementInteractions: the test listens for Esc reaching a parent such as a dialog
      <div onKeyDown={onKeyDown}>
        <VoidButton onConfirm={vi.fn()} />
      </div>
    )

    await userEvent.tab()
    await userEvent.keyboard("{Escape}")

    expect(onKeyDown).toHaveBeenCalledWith(expect.objectContaining({ key: "Escape" }))
  })

  it("stops asking on the key it is given in place of Esc", async () => {
    render(<VoidButton onConfirm={vi.fn()} keys={{ cancel: ["Backspace"] }} />)

    await userEvent.click(screen.getByRole("button", { name: "Void" }))
    await userEvent.keyboard("{Escape}")
    expect(screen.getByRole("button", { name: "Confirm void" })).toBeDefined()

    await userEvent.keyboard("{Backspace}")
    expect(screen.getByRole("button", { name: "Void" })).toBeDefined()
  })

  it("stops asking when focus leaves it", async () => {
    render(
      <>
        <VoidButton onConfirm={vi.fn()} />
        <Button>Cancel</Button>
      </>
    )

    await userEvent.click(screen.getByRole("button", { name: "Void" }))
    await userEvent.tab()

    expect(screen.getByRole("button", { name: "Void" })).toBeDefined()
  })

  it("stops asking after its timeout", () => {
    vi.useFakeTimers()
    const onConfirm = vi.fn()
    render(<VoidButton onConfirm={onConfirm} timeout={4000} />)

    fireEvent.click(screen.getByRole("button", { name: "Void" }), { detail: 1 })
    act(() => vi.advanceTimersByTime(4000))
    fireEvent.click(screen.getByRole("button", { name: "Void" }), { detail: 1 })

    expect(onConfirm).not.toHaveBeenCalled()
  })

  it("keeps asking past its timeout when asked without a pointer, until focus leaves", () => {
    vi.useFakeTimers()
    const onConfirm = vi.fn()
    render(<VoidButton onConfirm={onConfirm} timeout={4000} />)

    fireEvent.click(screen.getByRole("button", { name: "Void" }), { detail: 0 })
    act(() => vi.advanceTimersByTime(8000))
    fireEvent.click(screen.getByRole("button", { name: "Confirm void" }), { detail: 0 })

    expect(onConfirm).toHaveBeenCalledOnce()
  })

  it("does not confirm on a double-click", async () => {
    const user = userEvent.setup()
    const onConfirm = vi.fn()
    render(<VoidButton onConfirm={onConfirm} />)

    await user.dblClick(screen.getByRole("button", { name: "Void" }))

    expect(onConfirm).not.toHaveBeenCalled()
    expect(screen.getByRole("status").textContent).toBe("Void 2 invoices?")
  })

  it("cancels the repeats of a held Enter, so they cannot press it again", () => {
    const onConfirm = vi.fn()
    render(<VoidButton onConfirm={onConfirm} />)
    const button = screen.getByRole("button", { name: "Void" })

    fireEvent.click(button, { detail: 0 })
    const repeat = fireEvent.keyDown(button, { key: "Enter", repeat: true })

    expect(repeat).toBe(false)
  })
})
