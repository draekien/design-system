import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Toggle } from "@/components/toggle.tsx"

const toggle = (name: string) => screen.getByRole("button", { name })

describe("Toggle", () => {
  it("turns on and off by pointer, Space and Enter, and reports each change", async () => {
    const onPressedChange = vi.fn()
    render(<Toggle onPressedChange={onPressedChange}>Show archived</Toggle>)

    await userEvent.click(toggle("Show archived"))
    expect(toggle("Show archived").getAttribute("aria-pressed")).toBe("true")
    await userEvent.keyboard(" ")
    expect(toggle("Show archived").getAttribute("aria-pressed")).toBe("false")
    await userEvent.keyboard("{Enter}")

    expect(onPressedChange.mock.calls.map(([pressed]) => pressed)).toEqual([true, false, true])
  })

  it("keeps its on state after the pointer leaves it", async () => {
    render(<Toggle>Bold</Toggle>)

    await userEvent.click(toggle("Bold"))
    await userEvent.unhover(toggle("Bold"))

    expect(toggle("Bold").hasAttribute("data-pressed")).toBe(true)
    expect(toggle("Bold").getAttribute("aria-pressed")).toBe("true")
  })

  it("stays off and reports nothing while disabled", async () => {
    const onPressedChange = vi.fn()
    render(
      <Toggle disabled={true} onPressedChange={onPressedChange}>
        Bold
      </Toggle>
    )

    await userEvent.click(toggle("Bold"))

    expect(toggle("Bold").getAttribute("aria-pressed")).toBe("false")
    expect(onPressedChange).not.toHaveBeenCalled()
  })

  it("draws the outline variant unless ghost is asked for", () => {
    render(
      <>
        <Toggle>Outline</Toggle>
        <Toggle variant="ghost">Ghost</Toggle>
      </>
    )

    expect(toggle("Outline").dataset.variant).toBe("outline")
    expect(toggle("Outline").className).toContain("aria-pressed:border-foreground")
    expect(toggle("Ghost").dataset.variant).toBe("ghost")
    expect(toggle("Ghost").className).not.toContain("aria-pressed:border-foreground")
  })

  it("keeps a data-slot the consumer passes", () => {
    render(<Toggle {...{ "data-slot": "filter-toggle" }}>Filter</Toggle>)

    expect(toggle("Filter").dataset.slot).toBe("filter-toggle")
  })

  it("runs the consumer's pointer handler beside the press", async () => {
    const onPointerDown = vi.fn()
    render(<Toggle onPointerDown={onPointerDown}>Bold</Toggle>)

    await userEvent.click(toggle("Bold"))

    expect(onPointerDown).toHaveBeenCalledOnce()
  })
})
