import { act, fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type * as React from "react"
import { describe, expect, it, vi } from "vitest"
import { ButtonConfirm } from "./button.confirm.example.tsx"
import { buttonDocs } from "./button.docs.ts"
import { ButtonHold } from "./button.hold.example.tsx"

const colored = [
  "filled primary",
  "filled secondary",
  "filled destructive",
  "outline neutral",
  "ghost neutral",
  "ghost destructive",
]

const hero = "hero primary h-10"

const inline = "inline neutral auto"

function sized(...sizes: ReadonlyArray<string>): ReadonlyArray<string> {
  return colored.flatMap((look) => sizes.map((size) => `${look} ${size}`))
}

const every = sized("h-8", "h-6", "h-8 square", "h-6 square")

const coverage: Readonly<Record<string, ReadonlyArray<string>>> = {
  "button-ranks": [...sized("h-8"), hero, inline],
  "button-icons": [...every, hero, inline],
  "button-addon": [...sized("h-8", "h-6"), hero, inline],
  "button-hold": [...sized("h-8", "h-6"), inline],
  "button-confirm": [...sized("h-8", "h-6"), inline],
  "button-hero": [hero, "hero primary h-8", "hero primary h-6"],
  "button-link": [...every, hero, inline],
}

function sizeOf(button: Element): string {
  const heights = ["h-10", "h-8", "h-6"]
  const height = heights.find((name) => button.classList.contains(name)) ?? "auto"
  const isSquare =
    button.querySelector("[data-slot=button-media]") !== null &&
    button.querySelector("[data-slot=button-label], [data-slot=button-addon]") === null
  return isSquare ? `${height} square` : height
}

function drawnBy(Preview: React.ComponentType): ReadonlyArray<HTMLElement> {
  const { container } = render(<Preview />)
  return Array.from(container.querySelectorAll<HTMLElement>("[data-slot=button]"))
}

describe("button examples", () => {
  it.each(buttonDocs.examples)("draws every look and size of $name", ({ name, Preview }) => {
    const drawn = drawnBy(Preview).map(
      (button) => `${button.dataset.variant} ${button.dataset.color} ${sizeOf(button)}`
    )

    expect([...new Set(drawn)]).toEqual(expect.arrayContaining([...(coverage[name] ?? [""])]))
  })

  it.each(buttonDocs.examples)("names every button in $name", ({ Preview }) => {
    for (const button of drawnBy(Preview)) {
      expect(button.getAttribute("aria-label") ?? button.textContent).not.toBe("")
    }
  })
})

describe.each(buttonDocs.examples.filter((example) => example.states !== undefined))(
  "switched states of $name",
  ({ Preview }) => {
    it("draws every button loading", () => {
      const { container } = render(<Preview loading />)

      for (const button of container.querySelectorAll("button[data-slot=button]")) {
        expect(button.getAttribute("aria-busy")).toBe("true")
      }
    })

    it("draws every button disabled", () => {
      const { container } = render(<Preview disabled />)

      for (const button of container.querySelectorAll("button[data-slot=button]")) {
        expect(button.hasAttribute("data-disabled")).toBe(true)
      }
    })
  }
)

describe("button check examples", () => {
  function results(): ReadonlyArray<string> {
    return screen.getAllByRole("status").map((status) => status.textContent ?? "")
  }

  it("states what a confirmed action did", async () => {
    const user = userEvent.setup()
    render(<ButtonConfirm />)
    const [publish] = screen.getAllByRole("button", { name: "Publish rates" })
    if (publish === undefined) {
      throw new Error("No Publish rates button.")
    }

    await user.click(publish)
    await user.click(publish)

    expect(results()).toContain("Rates published")
  })

  it("states what a held action did", () => {
    vi.useFakeTimers()
    render(<ButtonHold />)
    const [publish] = screen.getAllByRole("button", { name: "Publish rates" })
    if (publish === undefined) {
      throw new Error("No Publish rates button.")
    }

    fireEvent.keyDown(publish, { key: " " })
    act(() => {
      vi.advanceTimersByTime(10_000)
    })

    expect(results()).toContain("Rates published")
    vi.useRealTimers()
  })
})

describe("a result in the button check examples", () => {
  it("clears when its button can be pressed again, so a repeat is announced", () => {
    vi.useFakeTimers()
    render(<ButtonConfirm />)
    const [publish] = screen.getAllByRole("button", { name: "Publish rates" })
    if (publish === undefined) {
      throw new Error("No Publish rates button.")
    }
    fireEvent.click(publish, { detail: 0 })
    act(() => vi.advanceTimersByTime(600))
    fireEvent.click(publish, { detail: 0 })
    expect(screen.queryByText("Rates published")).not.toBeNull()

    act(() => vi.advanceTimersByTime(4000))

    expect(screen.queryByText("Rates published")).toBeNull()
    vi.useRealTimers()
  })
})
