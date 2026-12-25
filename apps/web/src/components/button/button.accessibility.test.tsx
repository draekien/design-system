import { readFileSync } from "node:fs"
import { join } from "node:path"
import { act, fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type * as React from "react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { Button, ButtonLink } from "@/components/button.tsx"
import { useConfirmAction } from "@/hooks/use-confirm-action.ts"
import { useHoldAction } from "@/hooks/use-hold-action.ts"
import { readThemes, tintedContrastRatio } from "@/tokens/contrast.ts"
import { AccessibilitySections } from "../../playground/accessibility-sections.tsx"
import { buttonAccessibility } from "./button.accessibility.tsx"

const tokens = readFileSync(
  join(import.meta.dirname, "../../../../../registry/styles/tokens.gen.css"),
  "utf8"
)
const styles = readFileSync(
  join(import.meta.dirname, "../../../../../registry/styles/button.css"),
  "utf8"
)

function Hold({ onHold }: { onHold: () => void }): React.ReactElement {
  const hold = useHoldAction({ verb: "delete", question: "Delete INV-2039?", onHold })
  return <Button {...hold}>Delete INV-2039</Button>
}

function Confirm({ onConfirm }: { onConfirm: () => void }): React.ReactElement {
  const confirm = useConfirmAction({ verb: "remove", question: "Remove Priya Shah?", onConfirm })
  return <Button {...confirm}>Remove Priya Shah</Button>
}

afterEach(() => {
  vi.useRealTimers()
})

describe("button accessibility tab", () => {
  it("draws the four sections with each example's ratio in both themes", () => {
    render(<AccessibilitySections accessibility={buttonAccessibility} />)

    expect(screen.getAllByRole("region").map((region) => region.id)).toEqual([
      "use-cases",
      "interaction-style",
      "keyboard-navigation",
      "labelling-elements",
    ])
    expect(screen.getByText("Label 4.56:1 light, 6.88:1 dark")).toBeDefined()
    expect(screen.getByText("Ring 3.51:1 light, 6.70:1 dark")).toBeDefined()
    expect(screen.getByRole("link", { name: "Issue #278" })).toBeDefined()
  })

  it.each(buttonAccessibility.labelling.examples)(
    "names its $name example as its tag says",
    ({ role, name, Specimen }) => {
      render(<Specimen />)

      const named = screen.getByRole(role, {
        name: (accessible) => accessible.replace(/\s+/g, "") === name.replace(/\s+/g, ""),
      })
      expect(named).toBeDefined()
    }
  )

  it("warns about the destructive label only while it is under 4.5:1", () => {
    const { light } = readThemes(tokens)
    const { destructive, background } = light
    if (destructive == null || background == null) {
      throw new Error("The destructive colours are missing.")
    }
    const tint = { under: background, over: destructive }

    for (const alpha of [0.04, 0.07, 0.14]) {
      expect(tintedContrastRatio(destructive, { ...tint, alpha })).toBeLessThan(4.5)
    }
    expect(styles).toMatch(/:hover::before \{\s*opacity: 0\.04;/)
  })
})

describe("what the button accessibility tab states", () => {
  it("skips a disabled button on Tab, keeps a focusable one and a loading one", async () => {
    render(
      <>
        <Button disabled>Skipped</Button>
        <Button disabled focusableWhenDisabled>
          Kept
        </Button>
        <Button loading>Saving</Button>
      </>
    )

    await userEvent.tab()
    expect(document.activeElement?.textContent).toBe("Kept")
    await userEvent.tab()
    const loading = screen.getByRole("button", { name: "Saving" })
    expect(document.activeElement).toBe(loading)
    expect(loading.getAttribute("aria-busy")).toBe("true")
    expect(loading.getAttribute("aria-disabled")).toBe("true")
  })

  it("runs a button on Enter and Space, and follows a link on Enter only", async () => {
    const handleRun = vi.fn()
    const handleFollow = vi.fn((event: React.MouseEvent) => event.preventDefault())
    render(
      <>
        <Button onClick={handleRun}>Run</Button>
        <ButtonLink href="#invoices" onClick={handleFollow}>
          Invoices
        </ButtonLink>
      </>
    )

    await userEvent.tab()
    await userEvent.keyboard("{Enter}")
    await userEvent.keyboard(" ")
    expect(handleRun).toHaveBeenCalledTimes(2)
    await userEvent.tab()
    await userEvent.keyboard(" ")
    expect(handleFollow).not.toHaveBeenCalled()
    await userEvent.keyboard("{Enter}")
    expect(handleFollow).toHaveBeenCalledTimes(1)
    expect(screen.getByRole("link", { name: "Invoices" })).toBeDefined()
  })

  it.each(["Enter", " "])("runs a hold button when %j is held, not when released early", (key) => {
    vi.useFakeTimers()
    const onHold = vi.fn()
    render(<Hold onHold={onHold} />)
    const button = screen.getByRole("button", { name: "Delete INV-2039" })

    fireEvent.keyDown(button, { key })
    act(() => vi.advanceTimersByTime(300))
    fireEvent.keyUp(button, { key })
    expect(onHold).not.toHaveBeenCalled()
    expect(screen.getByRole("button", { name: "Hold to delete" })).toBe(button)
    expect(screen.getByRole("status").textContent).toBe("Hold to delete")
    expect(button.getAttribute("aria-describedby")).toBeNull()

    fireEvent.keyDown(button, { key })
    act(() => vi.advanceTimersByTime(1200))
    expect(onHold).toHaveBeenCalledTimes(1)
  })

  it("cancels a hold on Esc", () => {
    vi.useFakeTimers()
    const onHold = vi.fn()
    render(<Hold onHold={onHold} />)
    const button = screen.getByRole("button", { name: "Delete INV-2039" })

    fireEvent.keyDown(button, { key: "Enter" })
    fireEvent.keyDown(button, { key: "Escape" })
    act(() => vi.advanceTimersByTime(2000))

    expect(onHold).not.toHaveBeenCalled()
  })

  it("asks a screen reader's click and runs on the second", () => {
    const onHold = vi.fn()
    render(<Hold onHold={onHold} />)
    const button = screen.getByRole("button", { name: "Delete INV-2039" })

    fireEvent.click(button, { detail: 0 })
    expect(screen.getByRole("button", { name: "Confirm delete" })).toBe(button)
    expect(screen.getByRole("status").textContent).toBe("Delete INV-2039?")
    fireEvent.click(button, { detail: 0 })
    expect(onHold).toHaveBeenCalledTimes(1)
  })

  it("asks on the first press, ignores a held key and stops on Esc", async () => {
    const onConfirm = vi.fn()
    render(<Confirm onConfirm={onConfirm} />)

    await userEvent.tab()
    await userEvent.keyboard("{Enter}")
    const asking = screen.getByRole("button", { name: "Confirm remove" })
    expect(screen.getByRole("status").textContent).toBe("Remove Priya Shah?")
    expect(fireEvent.keyDown(asking, { key: "Enter", repeat: true })).toBe(false)
    await userEvent.keyboard("{Escape}")
    expect(screen.getByRole("button", { name: "Remove Priya Shah" })).toBe(asking)
    await userEvent.keyboard("{Enter}")
    await userEvent.keyboard(" ")
    expect(onConfirm).toHaveBeenCalledTimes(1)
  })
})
