import { fireEvent, render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type * as React from "react"
import { describe, expect, it, vi } from "vitest"
import {
  SelectionBar,
  SelectionBarAction,
  SelectionBarActions,
  type SelectionBarActionsProps,
  SelectionBarMenu,
  SelectionBarMenuItem,
  type SelectionBarProps,
} from "@/components/selection-bar.tsx"
import { useSelectionClear } from "@/hooks/use-selection.ts"

function InvoiceBar({
  onClear = () => {},
  onExport = () => {},
  keys,
  ...props
}: Partial<SelectionBarProps> & {
  onExport?: () => void
  keys?: ReadonlyArray<string>
}): React.ReactElement {
  const clear = useSelectionClear({ onClear, ...(keys === undefined ? {} : { keys }) })
  return (
    <SelectionBar count={3} label="Selected invoices" {...clear} {...props}>
      <SelectionBarActions>
        <SelectionBarAction onClick={onExport}>Export</SelectionBarAction>
      </SelectionBarActions>
      <SelectionBarMenu>
        <SelectionBarMenuItem>Record payment</SelectionBarMenuItem>
      </SelectionBarMenu>
    </SelectionBar>
  )
}

const bar = () => screen.getByRole("region", { name: "Selected invoices" })

describe("SelectionBar", () => {
  it("draws only an empty live region while nothing is selected", () => {
    render(<InvoiceBar count={0} />)

    expect(screen.queryByRole("region")).toBeNull()
    expect(screen.getByRole("status").textContent).toBe("")
  })

  it("shows and announces the count", () => {
    render(<InvoiceBar />)

    expect(bar().textContent).toContain("3 selected")
    expect(screen.getByRole("status").textContent).toBe("3 selected")
  })

  it("announces what you pass instead of the count", () => {
    render(<InvoiceBar announcement="Sending a reminder for 3 invoices" />)

    expect(screen.getByRole("status").textContent).toBe("Sending a reminder for 3 invoices")
  })

  it("clears from either Clear button", async () => {
    const onClear = vi.fn()
    render(<InvoiceBar onClear={onClear} />)

    for (const button of within(bar()).getAllByRole("button", { name: /^Clear/ })) {
      await userEvent.click(button)
    }

    expect(onClear).toHaveBeenCalledTimes(2)
  })

  it("clears on Escape from a control in the bar", async () => {
    const onClear = vi.fn()
    render(<InvoiceBar onClear={onClear} />)

    within(bar()).getByRole("button", { name: "Export" }).focus()
    await userEvent.keyboard("{Escape}")

    expect(onClear).toHaveBeenCalledOnce()
  })

  it("does not clear while Escape is only repeating, such as after it cancelled a hold", () => {
    const onClear = vi.fn()
    render(<InvoiceBar onClear={onClear} />)

    fireEvent.keyDown(within(bar()).getByRole("button", { name: "Export" }), {
      key: "Escape",
      repeat: true,
    })

    expect(onClear).not.toHaveBeenCalled()
  })

  it("closes the menu on Escape without clearing", async () => {
    const onClear = vi.fn()
    render(<InvoiceBar onClear={onClear} />)
    const trigger = within(bar()).getByRole("button", { name: "Show actions" })

    trigger.focus()
    await userEvent.keyboard("{Enter}")
    await screen.findByRole("menuitem", { name: "Record payment" })
    await userEvent.keyboard("{Escape}")

    expect(screen.queryByRole("menu")).toBeNull()
    expect(document.activeElement).toBe(trigger)
    expect(onClear).not.toHaveBeenCalled()
  })

  it("names the key the hook binds, and no key without one", () => {
    const { rerender } = render(<InvoiceBar />)

    expect(within(bar()).getByRole("button", { name: "Clear Esc" })).toBeDefined()

    rerender(<InvoiceBar keys={[]} />)

    expect(within(bar()).queryByRole("button", { name: /Esc/ })).toBeNull()
  })

  it("keeps every action and the menu focusable but inert while one is pending", async () => {
    const onExport = vi.fn()
    render(<InvoiceBar pending onExport={onExport} />)
    const exportButton = within(bar()).getByRole("button", { name: "Export" })
    const trigger = within(bar()).getByRole("button", { name: "Show actions" })

    await userEvent.click(exportButton)
    await userEvent.click(trigger)
    exportButton.focus()

    expect(onExport).not.toHaveBeenCalled()
    expect(screen.queryByRole("menu")).toBeNull()
    expect(document.activeElement).toBe(exportButton)
    expect(exportButton.getAttribute("aria-disabled")).toBe("true")
    expect(trigger.getAttribute("aria-disabled")).toBe("true")
    for (const clear of within(bar()).getAllByRole("button", { name: /^Clear/ })) {
      expect(clear.getAttribute("aria-disabled")).toBeNull()
      expect(clear.hasAttribute("disabled")).toBe(false)
    }
  })

  it("names a menu item's color in data-color and keeps color off the element", async () => {
    render(
      <SelectionBar count={3} label="Selected invoices" onClear={() => {}}>
        <SelectionBarMenu defaultOpen>
          <SelectionBarMenuItem>Record payment</SelectionBarMenuItem>
          <SelectionBarMenuItem color="destructive">Void</SelectionBarMenuItem>
        </SelectionBarMenu>
      </SelectionBar>
    )

    const neutral = await screen.findByRole("menuitem", { name: "Record payment" })
    const destructive = screen.getByRole("menuitem", { name: "Void" })

    expect(neutral.getAttribute("data-color")).toBe("neutral")
    expect(destructive.getAttribute("data-color")).toBe("destructive")
    expect(destructive.hasAttribute("color")).toBe(false)
  })

  it("takes no third action", () => {
    const actions: SelectionBarActionsProps["children"] = [
      <SelectionBarAction key="send">Send reminder</SelectionBarAction>,
      <SelectionBarAction key="export">Export</SelectionBarAction>,
      // @ts-expect-error the bar holds at most two actions
      <SelectionBarAction key="archive">Archive</SelectionBarAction>,
    ]

    expect(actions).toBeDefined()
  })
})
