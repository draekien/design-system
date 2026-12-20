import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import * as React from "react"
import { renderToString } from "react-dom/server"
import { describe, expect, it } from "vitest"
import { type RovingFocusMove, useRovingFocus } from "@/hooks/use-roving-focus.ts"

const keys: Readonly<Record<string, RovingFocusMove>> = {
  ArrowDown: "next",
  ArrowUp: "previous",
  Home: "first",
  End: "last",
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
        React.createElement(
          "li",
          { key: value },
          React.createElement(
            "a",
            { href: `/records/${value}`, ...roving.getItemProps(value) },
            value
          )
        )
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
    React.createElement("button", { type: "button", ...roving.getItemProps("owner") }, "Owner")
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
      React.createElement(
        "a",
        { href: "/records/REC-104", ...roving.getItemProps("REC-104") },
        "REC-104"
      ),
      React.createElement(Chips)
    ),
    React.createElement(
      "li",
      null,
      React.createElement(
        "a",
        { href: "/records/REC-103", ...roving.getItemProps("REC-103") },
        "REC-103"
      )
    )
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

  it("gives the first item the tab stop in server-rendered HTML", () => {
    const html = renderToString(React.createElement(Records, { values: ["REC-104", "REC-103"] }))

    const container = document.createElement("div")
    container.innerHTML = html
    const tabStops = Array.from(container.querySelectorAll("a")).map((link) => link.tabIndex)

    expect(tabStops).toEqual([0, -1])
  })

  it("leaves a nested group's items out of the outer group's moves", async () => {
    const user = userEvent.setup()
    render(React.createElement(Nested))

    await user.tab()
    await user.keyboard("{ArrowDown}")

    expect(document.activeElement).toBe(screen.getByRole("link", { name: "REC-103" }))
  })
})
