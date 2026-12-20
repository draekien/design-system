import { act, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import * as React from "react"
import { renderToString } from "react-dom/server"
import { describe, expect, it } from "vitest"
import {
  type RovingFocus,
  type RovingFocusMove,
  useRovingFocus,
  useRovingItem,
} from "@/hooks/use-roving-focus.ts"

const keys: Readonly<Record<string, RovingFocusMove>> = {
  ArrowDown: "next",
  ArrowUp: "previous",
  Home: "first",
  End: "last",
}

const renders = new Map<string, number>()

function Item({ roving, value }: { roving: RovingFocus; value: string }): React.ReactElement {
  renders.set(value, (renders.get(value) ?? 0) + 1)
  return React.createElement(
    "a",
    { href: `/records/${value}`, ...useRovingItem(roving, value) },
    value
  )
}

function Records({ values }: { values: ReadonlyArray<string> }): React.ReactElement {
  const roving = useRovingFocus()
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      "ul",
      {
        ...roving.getContainerProps(),
        onKeyDown: (event: React.KeyboardEvent) => {
          const move = keys[event.key]
          if (move !== undefined) {
            roving.move(move)
          }
        },
      },
      values.map((value) =>
        React.createElement("li", { key: value }, React.createElement(Item, { roving, value }))
      )
    ),
    React.createElement("button", { type: "button" }, "After the list")
  )
}

function Chips(): React.ReactElement {
  const roving = useRovingFocus()
  return React.createElement(
    "span",
    roving.getContainerProps(),
    React.createElement(Item, { roving, value: "owner" })
  )
}

function Nested(): React.ReactElement {
  const roving = useRovingFocus()
  return React.createElement(
    "ul",
    {
      ...roving.getContainerProps(),
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key === "ArrowDown") {
          roving.move("next")
        }
      },
    },
    React.createElement(
      "li",
      null,
      React.createElement(Item, { roving, value: "REC-104" }),
      React.createElement(Chips)
    ),
    React.createElement("li", null, React.createElement(Item, { roving, value: "REC-103" }))
  )
}

describe("useRovingFocus", () => {
  it("makes the items one tab stop, starting at the first", async () => {
    const user = userEvent.setup()
    render(React.createElement(Records, { values: ["REC-104", "REC-105", "REC-106"] }))

    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("link", { name: "REC-104" }))

    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "After the list" }))
  })

  it("moves focus to the next, previous, first and last item, stopping at the ends", async () => {
    const user = userEvent.setup()
    render(React.createElement(Records, { values: ["REC-104", "REC-105", "REC-106"] }))

    await user.tab()
    await user.keyboard("{ArrowUp}")
    expect(document.activeElement).toBe(screen.getByRole("link", { name: "REC-104" }))

    await user.keyboard("{ArrowDown}")
    expect(document.activeElement).toBe(screen.getByRole("link", { name: "REC-105" }))

    await user.keyboard("{End}{ArrowDown}")
    expect(document.activeElement).toBe(screen.getByRole("link", { name: "REC-106" }))

    await user.keyboard("{Home}")
    expect(document.activeElement).toBe(screen.getByRole("link", { name: "REC-104" }))
  })

  it("renders again only the two items the tab stop moves between", async () => {
    const user = userEvent.setup()
    render(React.createElement(Records, { values: ["REC-104", "REC-105", "REC-106"] }))
    await user.tab()
    renders.clear()

    await user.keyboard("{ArrowDown}")

    expect(Object.fromEntries(renders)).toEqual({ "REC-104": 1, "REC-105": 1 })
  })

  it("returns Tab to the item focused last", async () => {
    const user = userEvent.setup()
    render(React.createElement(Records, { values: ["REC-104", "REC-105", "REC-106"] }))

    await user.click(screen.getByRole("link", { name: "REC-106" }))
    await user.tab()
    await user.tab({ shift: true })

    expect(document.activeElement).toBe(screen.getByRole("link", { name: "REC-106" }))
  })

  it("makes the first item the tab stop again when the active item is removed", async () => {
    const user = userEvent.setup()
    const { rerender } = render(
      React.createElement(Records, { values: ["REC-104", "REC-105", "REC-106"] })
    )

    await user.click(screen.getByRole("link", { name: "REC-106" }))
    rerender(React.createElement(Records, { values: ["REC-104", "REC-105"] }))
    await user.tab({ shift: true })
    await user.tab({ shift: true })

    expect(document.activeElement).toBe(screen.getByRole("link", { name: "REC-104" }))
  })

  it("makes every item a tab stop in server-rendered HTML, so each is reachable without the script", () => {
    const html = renderToString(React.createElement(Records, { values: ["REC-104", "REC-103"] }))

    const container = document.createElement("div")
    container.innerHTML = html
    const tabStops = Array.from(container.querySelectorAll("a")).map((link) => link.tabIndex)

    expect(tabStops).toEqual([0, 0])
  })

  it("leaves a nested group's items out of the outer group's moves", async () => {
    const user = userEvent.setup()
    render(React.createElement(Nested))

    await user.tab()
    await user.keyboard("{ArrowDown}")

    expect(document.activeElement).toBe(screen.getByRole("link", { name: "REC-103" }))
  })
})

function Steps(): React.ReactElement {
  const roving = useRovingFocus()
  const [moved, setMoved] = React.useState<string | null>(null)
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      "ul",
      roving.getContainerProps(),
      ["REC-101", "REC-102", "REC-103"].map((value) =>
        React.createElement("li", { key: value }, React.createElement(Item, { roving, value }))
      )
    ),
    React.createElement(
      "button",
      { type: "button", onClick: () => roving.setActive("REC-103") },
      "Make the last record active"
    ),
    React.createElement(
      "button",
      { type: "button", onClick: () => roving.setActive("REC-999") },
      "Make a missing record active"
    ),
    React.createElement(
      "button",
      { type: "button", onClick: () => setMoved(roving.move("next", "REC-101")) },
      "Move past the first record"
    ),
    React.createElement(
      "button",
      { type: "button", onClick: () => setMoved(roving.focus("REC-999")) },
      "Focus a missing record"
    ),
    React.createElement("output", null, String(moved))
  )
}

describe("useRovingFocus setActive, move from and focus", () => {
  it("makes an item take Tab without focusing it", async () => {
    const user = userEvent.setup()
    render(React.createElement(Steps))

    await user.click(screen.getByRole("button", { name: "Make the last record active" }))
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Make the last record active" })
    )

    expect(screen.getByRole("link", { name: "REC-103" }).tabIndex).toBe(0)
    expect(screen.getByRole("link", { name: "REC-101" }).tabIndex).toBe(-1)
  })

  it("keeps the tab stop when asked to make a value no item has active", async () => {
    const user = userEvent.setup()
    render(React.createElement(Steps))

    await user.click(screen.getByRole("button", { name: "Make a missing record active" }))

    expect(screen.getByRole("link", { name: "REC-101" }).tabIndex).toBe(0)
  })

  it("counts a move from the item it names and returns the focused value", async () => {
    const user = userEvent.setup()
    render(React.createElement(Steps))

    await user.click(screen.getByRole("button", { name: "Move past the first record" }))

    expect(document.activeElement).toBe(screen.getByRole("link", { name: "REC-102" }))
    expect(screen.getByRole("status").textContent).toBe("REC-102")
  })

  it("returns null when no item has the value to focus", async () => {
    const user = userEvent.setup()
    render(React.createElement(Steps))

    await user.click(screen.getByRole("button", { name: "Focus a missing record" }))

    expect(screen.getByRole("status").textContent).toBe("null")
  })

  it("makes the first item the tab stop once the items mount", () => {
    render(React.createElement(Steps))
    act(() => undefined)

    expect(screen.getByRole("link", { name: "REC-101" }).tabIndex).toBe(0)
    expect(screen.getByRole("link", { name: "REC-102" }).tabIndex).toBe(-1)
  })
})
