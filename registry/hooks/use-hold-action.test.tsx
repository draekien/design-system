import { act, fireEvent, render, screen } from "@testing-library/react"
import * as React from "react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { Button } from "@/components/button.tsx"
import { type UseHoldActionOptions, useHoldAction } from "@/hooks/use-hold-action.ts"

afterEach(() => {
  vi.useRealTimers()
})

function HoldToVoid(
  options: Partial<UseHoldActionOptions> & Pick<UseHoldActionOptions, "onHold">
): React.ReactElement {
  const hold = useHoldAction({ question: "Void 2 invoices?", ...options })
  return (
    <Button variant="destructive" {...hold}>
      Hold to void
    </Button>
  )
}

function holdButton(): HTMLElement {
  return screen.getByRole("button", { name: "Hold to void" })
}

describe("useHoldAction", () => {
  it("runs its action once the pointer is held for the whole hold", () => {
    vi.useFakeTimers()
    const onHold = vi.fn()
    render(<HoldToVoid onHold={onHold} />)
    const button = holdButton()

    fireEvent.pointerDown(button, { button: 0, pointerType: "mouse" })
    act(() => vi.advanceTimersByTime(1199))
    expect(onHold).not.toHaveBeenCalled()
    act(() => vi.advanceTimersByTime(1))
    fireEvent.pointerUp(button, { button: 0, pointerType: "mouse" })
    fireEvent.click(button, { detail: 1 })

    expect(onHold).toHaveBeenCalledOnce()
  })

  it("reads a hold duration written in seconds, as minified CSS writes it", () => {
    vi.useFakeTimers()
    const onHold = vi.fn()
    render(
      <div ref={(element) => element?.style.setProperty("--transition-duration-hold", "2s")}>
        <HoldToVoid onHold={onHold} />
      </div>
    )

    fireEvent.pointerDown(holdButton(), { button: 0, pointerType: "mouse" })
    act(() => vi.advanceTimersByTime(1999))
    expect(onHold).not.toHaveBeenCalled()
    act(() => vi.advanceTimersByTime(1))

    expect(onHold).toHaveBeenCalledOnce()
  })

  it.each([
    ["released early", (button: HTMLElement) => fireEvent.pointerUp(button, { button: 0 })],
    ["dragged off", (button: HTMLElement) => fireEvent.pointerLeave(button)],
    ["cancelled by the browser", (button: HTMLElement) => fireEvent.pointerCancel(button)],
  ])("runs nothing when %s", (_case, end) => {
    vi.useFakeTimers()
    const onHold = vi.fn()
    render(<HoldToVoid onHold={onHold} />)
    const button = holdButton()

    fireEvent.pointerDown(button, { button: 0, pointerType: "mouse" })
    act(() => vi.advanceTimersByTime(600))
    end(button)
    act(() => vi.advanceTimersByTime(1200))

    expect(onHold).not.toHaveBeenCalled()
  })

  it("does not run its action when it unmounts during a hold", () => {
    vi.useFakeTimers()
    const onHold = vi.fn()
    const { unmount } = render(<HoldToVoid onHold={onHold} />)

    fireEvent.pointerDown(holdButton(), { button: 0, pointerType: "mouse" })
    unmount()
    act(() => vi.advanceTimersByTime(1200))

    expect(onHold).not.toHaveBeenCalled()
  })

  it("does not start a hold while the button is disabled", () => {
    vi.useFakeTimers()
    const onHold = vi.fn()
    function Disabled(): React.ReactElement {
      const hold = useHoldAction({ question: "Void 2 invoices?", onHold })
      return (
        <Button disabled focusableWhenDisabled {...hold}>
          Hold to void
        </Button>
      )
    }
    render(<Disabled />)

    fireEvent.pointerDown(holdButton(), { button: 0, pointerType: "mouse" })
    fireEvent.keyDown(holdButton(), { key: " " })
    act(() => vi.advanceTimersByTime(1200))

    expect(onHold).not.toHaveBeenCalled()
  })

  it("cancels a key hold released after the button turned disabled", () => {
    vi.useFakeTimers()
    const onHold = vi.fn()
    function Toggled({ disabled }: { disabled: boolean }): React.ReactElement {
      const hold = useHoldAction({ question: "Void 2 invoices?", onHold })
      return (
        <Button disabled={disabled} focusableWhenDisabled {...hold}>
          Hold to void
        </Button>
      )
    }
    const { rerender } = render(<Toggled disabled={false} />)

    fireEvent.keyDown(holdButton(), { key: " " })
    rerender(<Toggled disabled />)
    fireEvent.keyUp(holdButton(), { key: " " })
    act(() => vi.advanceTimersByTime(1200))

    expect(onHold).not.toHaveBeenCalled()
  })

  it("asks on a screen-reader click after a key hold ran while the button was busy", () => {
    vi.useFakeTimers()
    function Busy(): React.ReactElement {
      const [isBusy, setIsBusy] = React.useState(false)
      const hold = useHoldAction({ question: "Void 2 invoices?", onHold: () => setIsBusy(true) })
      return (
        <>
          <Button loading={isBusy} {...hold}>
            Hold to void
          </Button>
          <button type="button" onClick={() => setIsBusy(false)}>
            Done
          </button>
        </>
      )
    }
    render(<Busy />)
    const button = holdButton()

    fireEvent.keyDown(button, { key: " " })
    act(() => vi.advanceTimersByTime(1200))
    fireEvent.keyUp(button, { key: " " })
    act(() => vi.advanceTimersByTime(1))
    fireEvent.click(screen.getByRole("button", { name: "Done" }))
    fireEvent.click(holdButton(), { detail: 0 })

    expect(screen.getByRole("status").textContent).toBe("Void 2 invoices?")
  })

  it("runs its action when Space is held, and not when it is tapped", () => {
    vi.useFakeTimers()
    const onHold = vi.fn()
    render(<HoldToVoid onHold={onHold} />)
    const button = holdButton()

    fireEvent.keyDown(button, { key: " " })
    act(() => vi.advanceTimersByTime(100))
    fireEvent.keyUp(button, { key: " " })
    fireEvent.click(button, { detail: 0 })
    act(() => vi.advanceTimersByTime(1200))
    expect(onHold).not.toHaveBeenCalled()

    fireEvent.keyDown(button, { key: " " })
    act(() => vi.advanceTimersByTime(1200))
    fireEvent.keyUp(button, { key: " " })
    fireEvent.click(button, { detail: 0 })
    expect(onHold).toHaveBeenCalledOnce()
  })

  it("holds on the key it is given in place of Space and Enter", () => {
    vi.useFakeTimers()
    const onHold = vi.fn()
    render(<HoldToVoid onHold={onHold} keys={{ hold: ["H"] }} />)
    const button = holdButton()

    fireEvent.keyDown(button, { key: " " })
    act(() => vi.advanceTimersByTime(1200))
    fireEvent.keyUp(button, { key: " " })
    expect(onHold).not.toHaveBeenCalled()

    fireEvent.keyDown(button, { key: "h" })
    act(() => vi.advanceTimersByTime(1200))
    expect(onHold).toHaveBeenCalledOnce()
  })

  it("asks a screen reader's click to be confirmed instead of held", () => {
    const onHold = vi.fn()
    render(<HoldToVoid onHold={onHold} />)

    fireEvent.click(holdButton(), { detail: 0 })
    expect(onHold).not.toHaveBeenCalled()
    expect(screen.getByRole("status").textContent).toBe("Void 2 invoices?")

    fireEvent.click(screen.getByRole("button", { name: "Void 2 invoices?" }), { detail: 0 })
    expect(onHold).toHaveBeenCalledOnce()
  })

  it("still asks on a screen-reader click after focus left during a key hold", () => {
    render(<HoldToVoid onHold={vi.fn()} />)
    const button = holdButton()

    fireEvent.keyDown(button, { key: "Enter" })
    fireEvent.blur(button)
    fireEvent.click(button, { detail: 0 })

    expect(screen.getByRole("status").textContent).toBe("Void 2 invoices?")
  })
})
