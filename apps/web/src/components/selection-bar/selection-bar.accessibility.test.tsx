import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import * as React from "react"
import { describe, expect, it, vi } from "vitest"
import {
  SelectionBar,
  SelectionBarAction,
  SelectionBarActions,
  SelectionBarMenu,
  SelectionBarMenuItem,
  type SelectionBarProps,
} from "@/components/selection-bar.tsx"
import { useSelectionClear } from "@/hooks/use-selection.ts"
import { AccessibilitySections } from "../../playground/accessibility-sections.tsx"
import { selectionBarAccessibility } from "./selection-bar.accessibility.tsx"

function Bar({
  onClear = () => {},
  onExport = () => {},
  ...props
}: Partial<SelectionBarProps> & { onExport?: () => void }): React.ReactElement {
  const clear = useSelectionClear({ onClear })
  return (
    <SelectionBar count={3} label="Selected invoices" {...clear} {...props}>
      <SelectionBarActions>
        <SelectionBarAction onClick={onExport}>Export</SelectionBarAction>
      </SelectionBarActions>
      <SelectionBarMenu>
        <SelectionBarMenuItem>Record payment</SelectionBarMenuItem>
        <SelectionBarMenuItem>Print</SelectionBarMenuItem>
        <SelectionBarMenuItem>Void</SelectionBarMenuItem>
      </SelectionBarMenu>
    </SelectionBar>
  )
}

const focused = () => document.activeElement
const button = (name: string) => screen.getByRole("button", { name })

describe("selection bar accessibility tab", () => {
  it("draws the four sections with each pair's ratio in both themes", () => {
    render(<AccessibilitySections accessibility={selectionBarAccessibility} />)

    expect(
      screen.getAllByRole("region", { name: (_, element) => element.id !== "" }).map(({ id }) => id)
    ).toEqual(["use-cases", "interaction-style", "keyboard-navigation", "labelling-elements"])
    const ratios = screen
      .getAllByText(/:1 light, .*:1 dark, needs/)
      .map((element) => element.textContent)
    expect(ratios).toHaveLength(5)
    for (const ratio of ratios) {
      const [, light, dark, needed] =
        ratio?.match(/([\d.]+):1 light, ([\d.]+):1 dark, needs ([\d.]+):1/) ?? []
      expect(Math.min(Number(light), Number(dark)), ratio ?? "").toBeGreaterThanOrEqual(
        Number(needed)
      )
    }
  })
})

describe("what the selection bar accessibility tab states", () => {
  it("tabs through the action, the menu button and Clear, and activates them", async () => {
    const onExport = vi.fn()
    const onClear = vi.fn()
    render(<Bar onExport={onExport} onClear={onClear} />)

    await userEvent.tab()
    expect(focused()).toBe(button("Export"))
    await userEvent.keyboard("{Enter}")
    await userEvent.keyboard(" ")
    expect(onExport).toHaveBeenCalledTimes(2)
    await userEvent.tab()
    expect(focused()).toBe(button("Show actions"))
    await userEvent.tab()
    expect(focused()).toBe(button("Clear Esc"))
    await userEvent.keyboard("{Enter}")
    expect(onClear).toHaveBeenCalledOnce()
  })

  it.each(["{Enter}", " "])("moves through the menu after %j opens it", async (key) => {
    const onClear = vi.fn()
    render(<Bar onClear={onClear} />)
    const trigger = button("Show actions")
    const item = (name: string) => screen.getByRole("menuitem", { name })

    trigger.focus()
    await userEvent.keyboard(key)
    await screen.findByRole("menu")
    await expect.poll(focused).toBe(item("Record payment"))
    await userEvent.keyboard("{ArrowDown}")
    await expect.poll(focused).toBe(item("Print"))
    await userEvent.keyboard("{ArrowUp}")
    await expect.poll(focused).toBe(item("Record payment"))
    await userEvent.keyboard("{End}")
    await expect.poll(focused).toBe(item("Void"))
    await userEvent.keyboard("{Home}")
    await expect.poll(focused).toBe(item("Record payment"))
    await userEvent.keyboard("{Escape}")
    await expect.poll(focused).toBe(trigger)
    expect(screen.queryByRole("menu")).toBeNull()
    expect(onClear).not.toHaveBeenCalled()
  })

  it("clears on Esc only with useSelectionClear", async () => {
    const onClear = vi.fn()
    const handleClear = vi.fn()
    const { unmount } = render(<Bar onClear={onClear} />)

    button("Export").focus()
    await userEvent.keyboard("{Escape}")
    expect(onClear).toHaveBeenCalledOnce()
    unmount()

    render(
      <SelectionBar count={3} label="Selected invoices" onClear={handleClear}>
        <SelectionBarActions>
          <SelectionBarAction>Export</SelectionBarAction>
        </SelectionBarActions>
      </SelectionBar>
    )
    button("Export").focus()
    await userEvent.keyboard("{Escape}")
    expect(handleClear).not.toHaveBeenCalled()
  })

  it("closes an open tooltip on the first Esc and clears on the next", async () => {
    const onClear = vi.fn()
    render(<Bar onClear={onClear} />)

    await userEvent.tab()
    await userEvent.tab()
    await screen.findByText("Show actions")
    await userEvent.keyboard("{Escape}")
    expect(onClear).not.toHaveBeenCalled()
    await userEvent.keyboard("{Escape}")
    expect(onClear).toHaveBeenCalledOnce()
  })

  it("reads the count in a live region that outlasts the bar, or your announcement", () => {
    const { rerender } = render(<Bar count={0} />)
    const status = screen.getByRole("status")

    rerender(<Bar count={2} />)
    expect(status.textContent).toBe("2 selected")
    rerender(<Bar count={3} />)
    expect(status.textContent).toBe("3 selected")
    rerender(<Bar count={0} announcement="Voided 3 invoices" />)
    expect(status.textContent).toBe("Voided 3 invoices")
    expect(screen.getByRole("status")).toBe(status)
  })

  it("leaves focus where it was on opening and drops it to the page on closing", async () => {
    function Selecting(): React.ReactElement {
      const [count, setCount] = React.useState(0)
      return (
        <>
          <button type="button" onClick={() => setCount(1)}>
            Select
          </button>
          <Bar count={count} onClear={() => setCount(0)} />
        </>
      )
    }
    render(<Selecting />)

    await userEvent.click(button("Select"))
    expect(focused()).toBe(button("Select"))
    button("Export").focus()
    await userEvent.keyboard("{Escape}")
    expect(screen.queryByRole("region", { name: "Selected invoices" })).toBeNull()
    expect(focused()).toBe(document.body)
  })

  it("keeps actions and the menu focusable and announced disabled while pending", () => {
    render(<Bar pending />)
    const bar = screen.getByRole("region", { name: "Selected invoices" })

    for (const name of ["Export", "Show actions"]) {
      const control = within(bar).getByRole("button", { name })
      control.focus()
      expect(focused()).toBe(control)
      expect(control.getAttribute("aria-disabled")).toBe("true")
    }
    expect(button("Clear Esc").getAttribute("aria-disabled")).toBeNull()
  })
})
