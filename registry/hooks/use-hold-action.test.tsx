import { act, fireEvent, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import * as React from "react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { Button } from "@/components/button.tsx"
import { type UseHoldActionOptions, useHoldAction } from "@/hooks/use-hold-action.ts"

afterEach(() => {
  vi.useRealTimers()
})

function HoldToVoid({
  disabled,
  loading,
  focusableWhenDisabled,
  ...options
}: Partial<UseHoldActionOptions> &
  Pick<UseHoldActionOptions, "onHold"> & {
    disabled?: boolean
    loading?: boolean
    focusableWhenDisabled?: boolean
  }): React.ReactElement {
  const hold = useHoldAction({ verb: "void", question: "Void 2 invoices?", ...options })
  return (
    <Button
      variant="destructive"
      disabled={disabled}
      loading={loading}
      focusableWhenDisabled={focusableWhenDisabled}
      {...hold}
    >
      Void invoices
    </Button>
  )
}

function holdButton(): HTMLElement {
  return screen.getByRole("button", { name: "Void invoices" })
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
    render(<HoldToVoid disabled focusableWhenDisabled onHold={onHold} />)

    fireEvent.pointerDown(holdButton(), { button: 0, pointerType: "mouse" })
    fireEvent.keyDown(holdButton(), { key: " " })
    act(() => vi.advanceTimersByTime(1200))

    expect(onHold).not.toHaveBeenCalled()
  })

  it("cancels a key hold released after the button turned disabled", () => {
    vi.useFakeTimers()
    const onHold = vi.fn()
    const { rerender } = render(<HoldToVoid focusableWhenDisabled onHold={onHold} />)
    const button = holdButton()

    fireEvent.keyDown(button, { key: " " })
    rerender(<HoldToVoid disabled focusableWhenDisabled onHold={onHold} />)
    fireEvent.keyUp(button, { key: " " })
    act(() => vi.advanceTimersByTime(1200))

    expect(onHold).not.toHaveBeenCalled()
  })

  it("asks on a screen-reader click after a key hold ran while the button was busy", () => {
    vi.useFakeTimers()
    function Busy(): React.ReactElement {
      const [isBusy, setIsBusy] = React.useState(false)
      const hold = useHoldAction({
        verb: "void",
        question: "Void 2 invoices?",
        onHold: () => setIsBusy(true),
      })
      return (
        <>
          <Button loading={isBusy} {...hold}>
            Void invoices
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

    fireEvent.click(screen.getByRole("button", { name: "Confirm void" }), { detail: 0 })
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

  it("reads Hold to and the verb while held", () => {
    vi.useFakeTimers()
    render(<HoldToVoid onHold={vi.fn()} />)
    const button = holdButton()

    fireEvent.pointerDown(button, { button: 0, pointerType: "mouse" })

    expect(screen.getByRole("button", { name: "Hold to void" })).toBe(button)
  })

  it.each([
    [
      "the pointer",
      (button: HTMLElement) => fireEvent.pointerDown(button, { button: 0 }),
      (button: HTMLElement) => fireEvent.pointerUp(button, { button: 0 }),
    ],
    [
      "a key",
      (button: HTMLElement) => fireEvent.keyDown(button, { key: " " }),
      (button: HTMLElement) => fireEvent.keyUp(button, { key: " " }),
    ],
  ])("keeps the held label for 2 seconds after %s is released early", (_case, press, release) => {
    vi.useFakeTimers()
    render(<HoldToVoid onHold={vi.fn()} />)
    const button = holdButton()
    press(button)

    release(button)
    act(() => vi.advanceTimersByTime(1999))
    expect(screen.getByRole("button", { name: "Hold to void" })).toBe(button)
    act(() => vi.advanceTimersByTime(1))

    expect(holdButton()).toBe(button)
  })

  it.each([
    ["dragged off", (button: HTMLElement) => fireEvent.pointerLeave(button)],
    ["cancelled by the browser", (button: HTMLElement) => fireEvent.pointerCancel(button)],
  ])("returns to its resting label at once when %s", (_case, end) => {
    vi.useFakeTimers()
    render(<HoldToVoid onHold={vi.fn()} />)
    const button = holdButton()
    fireEvent.pointerDown(button, { button: 0, pointerType: "mouse" })

    end(button)

    expect(holdButton()).toBe(button)
  })

  it("says Press and hold on keyboard focus, and stops saying it while held", async () => {
    render(<HoldToVoid onHold={vi.fn()} />)
    const button = holdButton()

    await userEvent.tab()
    expect(await screen.findByText("Press and hold")).toBeTruthy()
    fireEvent.keyDown(button, { key: " " })

    await waitFor(() => expect(screen.queryByText("Press and hold")).toBeNull())
  })

  it.each([{ loading: true }, { disabled: true, focusableWhenDisabled: true }])(
    "says nothing about holding on a button that cannot be held: %o",
    async (props) => {
      vi.useFakeTimers({ shouldAdvanceTime: true })
      render(<HoldToVoid {...props} onHold={vi.fn()} />)

      await userEvent.tab()
      act(() => vi.advanceTimersByTime(400))

      expect(screen.queryByText("Press and hold")).toBeNull()
    }
  )

  it.each([
    ["Space", (button: HTMLElement) => fireEvent.keyDown(button, { key: " " })],
    ["the pointer", (button: HTMLElement) => fireEvent.pointerDown(button, { button: 0 })],
  ])("cancels a hold by %s on Esc", (_case, start) => {
    vi.useFakeTimers()
    const onHold = vi.fn()
    render(<HoldToVoid onHold={onHold} />)
    const button = holdButton()
    start(button)

    fireEvent.keyDown(button, { key: "Escape" })
    act(() => vi.advanceTimersByTime(1200))

    expect(onHold).not.toHaveBeenCalled()
    expect(holdButton()).toBe(button)
  })

  it("stops asking once a hold completes", () => {
    vi.useFakeTimers()
    const onHold = vi.fn()
    render(<HoldToVoid onHold={onHold} />)
    const button = holdButton()
    fireEvent.click(button)

    fireEvent.pointerDown(button, { button: 0 })
    act(() => vi.advanceTimersByTime(1200))
    fireEvent.pointerUp(button, { button: 0 })
    fireEvent.click(button)

    expect(onHold).toHaveBeenCalledOnce()
    expect(screen.getByRole("status").textContent).toBe("Void 2 invoices?")
  })

  it("says to hold when the pointer is pressed briefly while it asks", () => {
    vi.useFakeTimers()
    render(<HoldToVoid onHold={vi.fn()} />)
    const button = holdButton()
    fireEvent.click(button)

    fireEvent.pointerDown(button, { button: 0 })
    fireEvent.pointerUp(button, { button: 0 })
    fireEvent.click(button, { detail: 1 })

    expect(screen.getByRole("button", { name: "Hold to void" })).toBe(button)
    act(() => vi.advanceTimersByTime(2000))
    expect(screen.getByRole("button", { name: "Confirm void" })).toBe(button)
  })

  it("announces the held label after an early release", () => {
    vi.useFakeTimers()
    render(<HoldToVoid onHold={vi.fn()} />)
    const button = holdButton()

    fireEvent.keyDown(button, { key: " " })
    fireEvent.keyUp(button, { key: " " })

    expect(screen.getByRole("status").textContent).toBe("Hold to void")
  })

  it("keeps the button's data-slot under the tooltip", () => {
    render(<HoldToVoid onHold={vi.fn()} />)

    expect(holdButton().getAttribute("data-slot")).toBe("button")
  })
})
