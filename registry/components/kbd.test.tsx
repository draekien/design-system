import { cleanup, render } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"
import { Kbd, KbdCommand, KbdGroup } from "./kbd.tsx"

afterEach(cleanup)

function slot(container: HTMLElement, name: string): HTMLElement {
  const element = container.querySelector<HTMLElement>(`[data-slot="${name}"]`)
  if (element === null) {
    throw new Error(`No element with data-slot="${name}".`)
  }
  return element
}

describe("Kbd", () => {
  it("draws a key in a kbd element", () => {
    const { container } = render(<Kbd>X</Kbd>)

    expect(slot(container, "kbd").tagName).toBe("KBD")
    expect(slot(container, "kbd").textContent).toBe("X")
  })

  it("hides a symbol from screen readers and reads its label", () => {
    const { container } = render(
      <Kbd label="Command">
        <KbdCommand />
      </Kbd>
    )

    expect(slot(container, "kbd-glyph").closest('[aria-hidden="true"]')).not.toBeNull()
    expect(slot(container, "kbd").textContent).toBe("Command")
  })

  it("keeps its text colour beside its type size", () => {
    const { container } = render(<Kbd>X</Kbd>)

    expect(slot(container, "kbd").classList).toContain("text-foreground")
    expect(slot(container, "kbd").classList).toContain("text-label")
  })

  it("renders as the element passed to render", () => {
    const { container } = render(<Kbd render={<span />}>X</Kbd>)

    expect(slot(container, "kbd").tagName).toBe("SPAN")
  })
})

describe("KbdGroup", () => {
  it("nests each key's kbd inside one kbd", () => {
    const { container } = render(
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    )

    expect(slot(container, "kbd-group").tagName).toBe("KBD")
    expect(
      slot(container, "kbd-group").querySelectorAll(':scope > [data-slot="kbd"]')
    ).toHaveLength(2)
  })

  it("crops a symbol to its own bounds", () => {
    const { container } = render(<KbdCommand />)

    expect(slot(container, "kbd-glyph").getAttribute("viewBox")).toBe("3 3 18 18")
  })
})
