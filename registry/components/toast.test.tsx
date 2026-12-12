import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type * as React from "react"
import { describe, expect, it, vi } from "vitest"
import { Toast, type ToastPosition, ToastProvider, useToastManager } from "@/components/toast.tsx"

type AddOptions = Parameters<ReturnType<typeof useToastManager>["add"]>[0]

function AddButton({ options }: { options: AddOptions }): React.ReactElement {
  const toasts = useToastManager()
  return (
    <button type="button" onClick={() => toasts.add(options)}>
      Add
    </button>
  )
}

function renderToaster(options: AddOptions, position?: ToastPosition) {
  return render(
    <ToastProvider>
      <AddButton options={options} />
      <Toast position={position} />
    </ToastProvider>
  )
}

describe("Toast", () => {
  it("shows the title, description and action, and runs the action", async () => {
    const onClick = vi.fn()
    renderToaster({
      type: "error",
      title: "Couldn't turn on emails when someone comments",
      description: "The connection dropped.",
      timeout: 0,
      actionProps: { children: "Try again", onClick },
    })

    await userEvent.click(screen.getByRole("button", { name: "Add" }))
    expect(await screen.findByText("Couldn't turn on emails when someone comments")).toBeTruthy()
    expect(screen.getByText("The connection dropped.")).toBeTruthy()

    await userEvent.click(screen.getByRole("button", { name: "Try again" }))
    expect(onClick).toHaveBeenCalledOnce()
  })

  it("hides the type mark from screen readers", async () => {
    renderToaster({ type: "error", title: "Failed", timeout: 0 })
    await userEvent.click(screen.getByRole("button", { name: "Add" }))
    await screen.findByText("Failed")

    expect(document.querySelector('[data-slot="toast-mark"]')?.getAttribute("aria-hidden")).toBe(
      "true"
    )
  })

  it("announces a low-priority toast and keeps its action reachable", async () => {
    renderToaster({
      type: "error",
      title: "Couldn't archive REC-104",
      timeout: 0,
      actionProps: { children: "Try again" },
    })
    await userEvent.click(screen.getByRole("button", { name: "Add" }))

    const title = await screen.findByText("Couldn't archive REC-104")
    expect(title.closest('[aria-live="polite"]')).not.toBeNull()
    expect(title.closest('[aria-hidden="true"]')).toBeNull()
    expect(screen.getByRole("button", { name: "Try again" })).toBeTruthy()
  })

  it("reaches the action before Close by Tab", async () => {
    renderToaster({
      title: "Couldn't archive REC-104",
      timeout: 0,
      actionProps: { children: "Try again" },
    })
    await userEvent.click(screen.getByRole("button", { name: "Add" }))
    await screen.findByText("Couldn't archive REC-104")

    screen.getByRole("button", { name: "Try again" }).focus()
    await userEvent.tab()
    expect(document.activeElement?.getAttribute("aria-label")).toBe("Close")
  })

  it("closes from its Close button", async () => {
    renderToaster({ title: "Reminder sent for 3 invoices", timeout: 0 })
    await userEvent.click(screen.getByRole("button", { name: "Add" }))
    await userEvent.hover(await screen.findByText("Reminder sent for 3 invoices"))

    await userEvent.click(screen.getByRole("button", { name: "Close" }))
    await waitFor(() => expect(screen.queryByText("Reminder sent for 3 invoices")).toBeNull())
  })

  it.each([
    ["top-start", "top", "start"],
    ["bottom-center", "bottom", "center"],
    [undefined, "bottom", "end"],
  ] as const)("places the stack at %s", async (position, side, align) => {
    renderToaster({ title: "Saved", timeout: 0 }, position)
    await userEvent.click(screen.getByRole("button", { name: "Add" }))
    await screen.findByText("Saved")

    const viewport = document.querySelector('[data-slot="toast-viewport"]')
    expect(viewport?.getAttribute("data-side")).toBe(side)
    expect(viewport?.getAttribute("data-align")).toBe(align)
  })
})
