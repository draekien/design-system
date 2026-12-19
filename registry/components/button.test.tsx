import { act, fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import * as React from "react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { Button, ButtonCount } from "@/components/button.tsx"

afterEach(() => {
  vi.useRealTimers()
})

describe("Button", () => {
  it("runs its action when pressed", async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Send reminder</Button>)

    await userEvent.click(screen.getByRole("button", { name: "Send reminder" }))

    expect(onClick).toHaveBeenCalledOnce()
  })

  it("runs nothing when the pointer is pressed on it and released off it", async () => {
    const onClick = vi.fn()
    render(
      <div>
        <Button onClick={onClick}>Export</Button>
        <p>Outside</p>
      </div>
    )
    const user = userEvent.setup()

    await user.pointer([
      { keys: "[MouseLeft>]", target: screen.getByRole("button", { name: "Export" }) },
      { target: screen.getByText("Outside") },
      { keys: "[/MouseLeft]", target: screen.getByText("Outside") },
    ])

    expect(onClick).not.toHaveBeenCalled()
  })

  it("stays focusable and busy while loading, keeps its name and ignores presses", async () => {
    const onClick = vi.fn()
    render(
      <Button loading onClick={onClick}>
        Send reminder
      </Button>
    )

    await userEvent.tab()
    const button = screen.getByRole("button", { name: "Send reminder" })
    await userEvent.click(button)
    await userEvent.keyboard("{Enter}")

    expect(document.activeElement).toBe(button)
    expect(button.getAttribute("aria-busy")).toBe("true")
    expect(button.getAttribute("aria-disabled")).toBe("true")
    expect(onClick).not.toHaveBeenCalled()
  })

  it("keeps a ref in its label on the visible label while loading and after", () => {
    const labelRef = React.createRef<HTMLSpanElement>()
    const label = (loading: boolean) => (
      <Button loading={loading}>
        <span ref={labelRef}>Save review</span>
      </Button>
    )
    const { rerender } = render(label(false))

    rerender(label(true))
    expect(labelRef.current?.closest("[aria-hidden]")).toBeNull()

    rerender(label(false))
    expect(labelRef.current).toBe(screen.getByText("Save review"))
  })

  it("mounts each component in its label once when loading starts", () => {
    const onMount = vi.fn()
    function Tally(): React.ReactElement {
      React.useEffect(onMount, [])
      return <span>Save review</span>
    }
    const label = (loading: boolean) => (
      <Button loading={loading}>
        <Tally />
      </Button>
    )
    const { rerender } = render(label(false))

    rerender(label(true))

    expect(onMount).toHaveBeenCalledOnce()
  })

  it("is skipped by Tab while disabled", async () => {
    render(
      <>
        <Button disabled>Export</Button>
        <Button>Clear</Button>
      </>
    )

    await userEvent.tab()

    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Clear" }))
  })

  it("names an icon-only button from its aria-label", () => {
    render(
      <Button size="icon" aria-label="More actions">
        <svg aria-hidden="true" />
      </Button>
    )

    expect(screen.getByRole("button", { name: "More actions" })).toBeDefined()
  })
})

describe("ButtonCount", () => {
  it("shows a large value compact and reads it in full with its unit", () => {
    render(
      <Button variant="outline">
        Star on GitHub
        <ButtonCount icon={<svg aria-hidden="true" />} value={128400} unit="stars" />
      </Button>
    )

    expect(screen.getByRole("button", { name: "Star on GitHub 128,400 stars" })).toBeDefined()
    expect(screen.getByText("128.4K").getAttribute("aria-hidden")).toBe("true")
  })

  it("shows a value under 10,000 in full", () => {
    render(
      <Button>
        Star
        <ButtonCount icon={<svg aria-hidden="true" />} value={9999} unit="stars" />
      </Button>
    )

    expect(screen.getByText("9,999")).toBeDefined()
  })
})

describe("Button behaviour hold", () => {
  it("rejects onHold without behaviour hold", () => {
    render(
      // @ts-expect-error onHold needs behaviour="hold"
      <Button onHold={vi.fn()} confirmLabel="Void 2 invoices?">
        Hold to void
      </Button>
    )

    expect(screen.getByRole("button", { name: "Hold to void" })).toBeDefined()
  })

  it("takes onHold and confirmLabel instead of onClick", () => {
    render(
      // @ts-expect-error a hold button has no onClick; it runs onHold
      <Button behaviour="hold" onHold={vi.fn()} confirmLabel="Void 2 invoices?" onClick={vi.fn()}>
        Hold to void
      </Button>
    )

    expect(screen.getByRole("button", { name: "Hold to void" })).toBeDefined()
  })

  it("does not run its action when it unmounts during a hold", () => {
    vi.useFakeTimers()
    const onHold = vi.fn()
    const { unmount } = render(
      <Button behaviour="hold" onHold={onHold} confirmLabel="Void 2 invoices?">
        Hold to void
      </Button>
    )

    fireEvent.pointerDown(screen.getByRole("button", { name: "Hold to void" }), {
      button: 0,
      pointerType: "mouse",
    })
    unmount()
    act(() => vi.advanceTimersByTime(1200))

    expect(onHold).not.toHaveBeenCalled()
  })

  it("still asks on a screen-reader click after focus left during a key hold", () => {
    const onHold = vi.fn()
    render(
      <Button behaviour="hold" onHold={onHold} confirmLabel="Void 2 invoices?">
        Hold to void
      </Button>
    )
    const button = screen.getByRole("button", { name: "Hold to void" })

    fireEvent.keyDown(button, { key: "Enter" })
    fireEvent.blur(button)
    fireEvent.click(button, { detail: 0 })

    expect(screen.getByRole("status").textContent).toBe("Void 2 invoices?")
  })

  it("runs its action once the pointer is held for the whole hold", () => {
    vi.useFakeTimers()
    const onHold = vi.fn()
    render(
      <Button behaviour="hold" onHold={onHold} confirmLabel="Void 2 invoices?">
        Hold to void
      </Button>
    )
    const button = screen.getByRole("button", { name: "Hold to void" })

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
      <div ref={(element) => element?.style.setProperty("--button-hold", "1.2s")}>
        <Button behaviour="hold" onHold={onHold} confirmLabel="Void 2 invoices?">
          Hold to void
        </Button>
      </div>
    )
    const button = screen.getByRole("button", { name: "Hold to void" })

    fireEvent.pointerDown(button, { button: 0, pointerType: "mouse" })
    act(() => vi.advanceTimersByTime(1199))
    expect(onHold).not.toHaveBeenCalled()
    act(() => vi.advanceTimersByTime(1))

    expect(onHold).toHaveBeenCalledOnce()
  })

  it.each([
    ["released early", (button: HTMLElement) => fireEvent.pointerUp(button, { button: 0 })],
    ["dragged off", (button: HTMLElement) => fireEvent.pointerLeave(button)],
  ])("runs nothing when %s", (_case, end) => {
    vi.useFakeTimers()
    const onHold = vi.fn()
    render(
      <Button behaviour="hold" onHold={onHold} confirmLabel="Void 2 invoices?">
        Hold to void
      </Button>
    )
    const button = screen.getByRole("button", { name: "Hold to void" })

    fireEvent.pointerDown(button, { button: 0, pointerType: "mouse" })
    act(() => vi.advanceTimersByTime(600))
    end(button)
    act(() => vi.advanceTimersByTime(1200))

    expect(onHold).not.toHaveBeenCalled()
  })

  it("runs its action when Space is held, and not when it is tapped", () => {
    vi.useFakeTimers()
    const onHold = vi.fn()
    render(
      <Button behaviour="hold" onHold={onHold} confirmLabel="Void 2 invoices?">
        Hold to void
      </Button>
    )
    const button = screen.getByRole("button", { name: "Hold to void" })

    fireEvent.keyDown(button, { key: " " })
    act(() => vi.advanceTimersByTime(100))
    fireEvent.keyUp(button, { key: " " })
    fireEvent.click(button, { detail: 0 })
    expect(onHold).not.toHaveBeenCalled()

    fireEvent.keyDown(button, { key: " " })
    act(() => vi.advanceTimersByTime(1200))
    fireEvent.keyUp(button, { key: " " })
    fireEvent.click(button, { detail: 0 })
    expect(onHold).toHaveBeenCalledOnce()
  })

  it("asks a screen reader's click to be confirmed instead of held", () => {
    const onHold = vi.fn()
    render(
      <Button behaviour="hold" onHold={onHold} confirmLabel="Void 2 invoices?">
        Hold to void
      </Button>
    )

    fireEvent.click(screen.getByRole("button", { name: "Hold to void" }), { detail: 0 })
    expect(onHold).not.toHaveBeenCalled()

    fireEvent.click(screen.getByRole("button", { name: "Void 2 invoices?" }), { detail: 0 })
    expect(onHold).toHaveBeenCalledOnce()
  })
})

describe("Button behaviour confirm", () => {
  it("asks on the first press and runs its action on the second", async () => {
    const onConfirm = vi.fn()
    render(
      <Button
        behaviour="confirm"
        variant="destructive"
        confirmLabel="Void 2 invoices?"
        onConfirm={onConfirm}
      >
        Void
      </Button>
    )

    await userEvent.click(screen.getByRole("button", { name: "Void" }))
    expect(onConfirm).not.toHaveBeenCalled()
    expect(screen.getByRole("status").textContent).toBe("Void 2 invoices?")

    await userEvent.click(screen.getByRole("button", { name: "Void 2 invoices?" }))
    expect(onConfirm).toHaveBeenCalledOnce()
    expect(screen.getByRole("button", { name: "Void" })).toBeDefined()
  })

  it("stops asking when Esc is pressed, and does not pass Esc on", async () => {
    const onKeyDown = vi.fn()
    render(
      // biome-ignore lint/a11y/noStaticElementInteractions: the test listens for Esc reaching a parent such as a dialog
      <div onKeyDown={onKeyDown}>
        <Button behaviour="confirm" confirmLabel="Void 2 invoices?" onConfirm={vi.fn()}>
          Void
        </Button>
      </div>
    )

    await userEvent.click(screen.getByRole("button", { name: "Void" }))
    await userEvent.keyboard("{Escape}")

    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Void" }))
    expect(onKeyDown).not.toHaveBeenCalledWith(expect.objectContaining({ key: "Escape" }))
  })

  it("stops asking when focus leaves it", async () => {
    render(
      <>
        <Button behaviour="confirm" confirmLabel="Void 2 invoices?" onConfirm={vi.fn()}>
          Void
        </Button>
        <Button>Cancel</Button>
      </>
    )

    await userEvent.click(screen.getByRole("button", { name: "Void" }))
    await userEvent.tab()

    expect(screen.getByRole("button", { name: "Void" })).toBeDefined()
  })

  it("stops asking after its timeout", async () => {
    vi.useFakeTimers()
    const onConfirm = vi.fn()
    render(
      <Button
        behaviour="confirm"
        confirmLabel="Void 2 invoices?"
        onConfirm={onConfirm}
        timeout={4000}
      >
        Void
      </Button>
    )

    fireEvent.click(screen.getByRole("button", { name: "Void" }), { detail: 1 })
    act(() => vi.advanceTimersByTime(4000))
    fireEvent.click(screen.getByRole("button", { name: "Void" }), { detail: 1 })

    expect(onConfirm).not.toHaveBeenCalled()
  })

  it("keeps asking past its timeout when armed without a pointer, until focus leaves", () => {
    vi.useFakeTimers()
    const onConfirm = vi.fn()
    render(
      <Button
        behaviour="confirm"
        confirmLabel="Void 2 invoices?"
        onConfirm={onConfirm}
        timeout={4000}
      >
        Void
      </Button>
    )

    fireEvent.click(screen.getByRole("button", { name: "Void" }), { detail: 0 })
    act(() => vi.advanceTimersByTime(8000))
    fireEvent.click(screen.getByRole("button", { name: "Void 2 invoices?" }), { detail: 0 })

    expect(onConfirm).toHaveBeenCalledTimes(1)
  })

  it("does not confirm on a double-click", async () => {
    const user = userEvent.setup()
    const onConfirm = vi.fn()
    render(
      <Button behaviour="confirm" confirmLabel="Void 2 invoices?" onConfirm={onConfirm}>
        Void
      </Button>
    )

    await user.dblClick(screen.getByRole("button", { name: "Void" }))

    expect(onConfirm).not.toHaveBeenCalled()
    expect(screen.getByRole("status").textContent).toBe("Void 2 invoices?")
  })
})
