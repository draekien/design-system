import { act, fireEvent, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type * as React from "react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { Toast, ToastProvider, useToastManager } from "@/components/toast.tsx"
import { AccessibilitySections } from "../../playground/accessibility-sections.tsx"
import { toastAccessibility } from "./toast.accessibility.tsx"
import type { ToastOptions } from "./toast-parts.specifications.tsx"

function Add({ toasts }: { toasts: ReadonlyArray<ToastOptions> }): React.ReactElement {
  const manager = useToastManager()
  return (
    <button
      type="button"
      onClick={() => {
        for (const toast of toasts) {
          manager.add(toast)
        }
      }}
    >
      Add
    </button>
  )
}

async function open(...toasts: ReadonlyArray<ToastOptions>) {
  render(
    <ToastProvider>
      <Add toasts={toasts} />
      <Toast />
    </ToastProvider>
  )
  await userEvent.click(screen.getByRole("button", { name: "Add" }))
}

function focused(): string | null | undefined {
  const element = document.activeElement
  return element?.getAttribute("aria-label") ?? element?.querySelector("h2")?.textContent
}

const older: ToastOptions = { title: "Export started", timeout: 0 }

const newer: ToastOptions = {
  title: "Couldn't archive REC-104",
  description: "The connection dropped.",
  timeout: 0,
  actionProps: { children: "Try again" },
}

afterEach(() => {
  vi.useRealTimers()
})

describe("toast accessibility tab", () => {
  it("draws the four sections", () => {
    render(<AccessibilitySections accessibility={toastAccessibility} />)

    expect(screen.getAllByRole("region", { name: /./ }).length).toBeGreaterThanOrEqual(4)
    for (const id of [
      "use-cases",
      "interaction-style",
      "keyboard-navigation",
      "labelling-elements",
    ]) {
      expect(document.getElementById(id)).not.toBeNull()
    }
  })
})

describe("what the toast accessibility tab states", () => {
  it("is a polite region named Notifications holding dialogs, without taking focus", async () => {
    await open(newer)

    const stack = screen.getByRole("region", { name: "Notifications" })
    const toast = await screen.findByRole("dialog", { name: "Couldn't archive REC-104" })
    expect(stack.getAttribute("aria-live")).toBe("polite")
    expect(stack.contains(toast)).toBe(true)
    expect(toast.getAttribute("aria-describedby")).toBe(
      screen.getByText("The connection dropped.").id
    )
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Add" }))
    expect(screen.queryByRole("button", { name: "Close" })).toBeNull()
  })

  it("raises a high priority toast as an alert and hides it in the stack until focus", async () => {
    await open({ ...newer, priority: "high" })

    const alert = await screen.findByRole("alert")
    const toast = document.querySelector('[data-slot="toast"]')
    expect(alert.textContent).toContain("Couldn't archive REC-104")
    expect(toast?.getAttribute("role")).toBe("alertdialog")
    expect(toast?.getAttribute("aria-hidden")).toBe("true")

    await userEvent.keyboard("{F6}")

    expect(toast?.getAttribute("aria-hidden")).toBeNull()
  })

  it("moves through the stack with F6 and Tab, and returns with Shift and Tab", async () => {
    await open(older, newer)
    await screen.findByRole("dialog", { name: "Couldn't archive REC-104" })

    await userEvent.keyboard("{F6}")
    expect(document.activeElement).toBe(screen.getByRole("region", { name: "Notifications" }))
    expect(screen.getAllByRole("button", { name: "Close" })).toHaveLength(2)
    await userEvent.tab({ shift: true })
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Add" }))

    await userEvent.keyboard("{F6}")
    const order: Array<string | null | undefined> = []
    for (let step = 0; step < 5; step += 1) {
      await userEvent.tab()
      order.push(
        document.activeElement?.getAttribute("role") === "dialog"
          ? focused()
          : (document.activeElement?.getAttribute("aria-label") ??
              document.activeElement?.textContent)
      )
    }
    expect(order).toEqual([
      "Couldn't archive REC-104",
      "Try again",
      "Close",
      "Export started",
      "Close",
    ])
    await userEvent.tab({ shift: true })
    expect(focused()).toBe("Export started")
    await userEvent.tab({ shift: true })
    expect(document.activeElement?.getAttribute("aria-label")).toBe("Close")
  })

  it("closes the focused toast on Esc and moves focus on", async () => {
    await open(older, newer)
    await screen.findByRole("dialog", { name: "Couldn't archive REC-104" })

    await userEvent.keyboard("{F6}")
    await userEvent.tab()
    await userEvent.keyboard("{Escape}")

    await waitFor(() => expect(screen.queryByText("Couldn't archive REC-104")).toBeNull())
    expect(focused()).toBe("Export started")
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(screen.queryByText("Export started")).toBeNull())
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Add" }))
  })

  it("closes after 5 seconds, but not while hovered", () => {
    vi.useFakeTimers()
    render(
      <ToastProvider>
        <Add toasts={[{ title: "Export started" }]} />
        <Toast />
      </ToastProvider>
    )
    fireEvent.click(screen.getByRole("button", { name: "Add" }))
    const stack = screen.getByRole("region", { name: "Notifications" })

    fireEvent.mouseEnter(stack)
    act(() => vi.advanceTimersByTime(20_000))
    expect(screen.queryByText("Export started")).not.toBeNull()

    fireEvent.mouseLeave(stack)
    act(() => vi.advanceTimersByTime(5000))
    expect(screen.queryByText("Export started")).toBeNull()
  })

  it("keeps a toast open past 5 seconds while the stack is focused", () => {
    vi.useFakeTimers()
    render(
      <ToastProvider>
        <Add toasts={[{ title: "Export started" }]} />
        <Toast />
      </ToastProvider>
    )
    fireEvent.click(screen.getByRole("button", { name: "Add" }))

    act(() => {
      fireEvent.keyDown(window, { key: "F6" })
    })
    act(() => vi.advanceTimersByTime(20_000))

    expect(screen.queryByText("Export started")).not.toBeNull()
  })

  it("leaves focus where it is on F6 while no toast is open", async () => {
    await open()

    await userEvent.keyboard("{F6}")

    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Add" }))
  })

  it("hides Close's tooltip on the first Esc and closes the toast on the next", async () => {
    await open(older)
    await screen.findByRole("dialog", { name: "Export started" })
    await userEvent.keyboard("{F6}")
    await userEvent.tab()
    await userEvent.tab()
    await screen.findByText("Esc", {}, { timeout: 2000 })

    await userEvent.keyboard("{Escape}")

    await waitFor(() => expect(screen.queryByText("Esc")).toBeNull())
    expect(screen.queryByText("Export started")).not.toBeNull()
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(screen.queryByText("Export started")).toBeNull())
  })

  it.each(["{Enter}", " "])("runs the action and Close on %j", async (key) => {
    const handleRetry = vi.fn()
    await open({ ...older, actionProps: { children: "Try again", onClick: handleRetry } })
    await screen.findByRole("dialog", { name: "Export started" })

    await userEvent.keyboard("{F6}")
    await userEvent.tab()
    await userEvent.tab()
    await userEvent.keyboard(key)
    expect(handleRetry).toHaveBeenCalledOnce()
    await userEvent.tab()
    await userEvent.keyboard(key)

    await waitFor(() => expect(screen.queryByText("Export started")).toBeNull())
  })

  it("hides the mark and keeps a toast with timeout 0 open", () => {
    vi.useFakeTimers()
    render(
      <ToastProvider>
        <Add toasts={[older]} />
        <Toast />
      </ToastProvider>
    )
    fireEvent.click(screen.getByRole("button", { name: "Add" }))

    act(() => vi.advanceTimersByTime(60_000))

    expect(screen.queryByText("Export started")).not.toBeNull()
    expect(document.querySelector("[data-slot=toast-mark]")?.getAttribute("aria-hidden")).toBe(
      "true"
    )
  })
})
