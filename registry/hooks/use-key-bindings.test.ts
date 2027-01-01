import { fireEvent, render, screen } from "@testing-library/react"
import * as React from "react"
import { describe, expect, it, vi } from "vitest"
import { type KeyBinding, matchesKey, useKeyBindings } from "@/hooks/use-key-bindings.ts"

const none = { altKey: false, ctrlKey: false, metaKey: false, shiftKey: false }

describe("matchesKey", () => {
  it.each<[string, Partial<KeyboardEvent> & { key: string }, boolean]>([
    ["X", { key: "x" }, true],
    ["X", { key: "X", shiftKey: true }, true],
    ["X", { key: "x", ctrlKey: true }, false],
    ["Space", { key: " " }, true],
    ["Space", { key: " ", shiftKey: true }, false],
    ["Shift+Space", { key: " ", shiftKey: true }, true],
    ["Shift+Space", { key: " " }, false],
    ["ArrowDown", { key: "ArrowDown" }, true],
    ["ArrowDown", { key: "ArrowUp" }, false],
    ["Control+Enter", { key: "Enter", ctrlKey: true }, true],
    ["?", { key: "?", shiftKey: true }, true],
    ["Shift+?", { key: "?" }, false],
    ["Control+A", { key: "a", ctrlKey: true }, true],
    ["Control+A", { key: "A", ctrlKey: true, shiftKey: true }, false],
    ["Meta+A", { key: "a", metaKey: true, shiftKey: true }, false],
    ["Control+Shift+A", { key: "A", ctrlKey: true, shiftKey: true }, true],
    ["Control+?", { key: "?", ctrlKey: true, shiftKey: true }, true],
  ])("%s matches %o: %s", (shortcut, press, expected) => {
    expect(matchesKey({ ...none, ...press }, shortcut)).toBe(expected)
  })
})

function Row({ bindings }: { bindings: ReadonlyArray<KeyBinding> }): React.ReactElement {
  return React.createElement("button", { type: "button", ...useKeyBindings(bindings) }, "Row")
}

describe("useKeyBindings", () => {
  it("runs the first matching binding and prevents the key's default", () => {
    const select = vi.fn()
    const peek = vi.fn()
    render(
      React.createElement(Row, {
        bindings: [
          { keys: ["X", "Shift+Space"], run: select },
          { keys: ["Space"], run: peek },
        ],
      })
    )

    const notPrevented = fireEvent.keyDown(screen.getByRole("button"), { key: " " })

    expect(peek).toHaveBeenCalledOnce()
    expect(select).not.toHaveBeenCalled()
    expect(notPrevented).toBe(false)
  })

  it("leaves the default when a binding opts out", () => {
    const close = vi.fn()
    render(
      React.createElement(Row, {
        bindings: [{ keys: ["Escape"], run: close, preventDefault: false }],
      })
    )

    const notPrevented = fireEvent.keyDown(screen.getByRole("button"), { key: "Escape" })

    expect(close).toHaveBeenCalledOnce()
    expect(notPrevented).toBe(true)
  })

  it("skips a key press another handler already prevented", () => {
    const peek = vi.fn()
    render(
      React.createElement(
        "div",
        { onKeyDownCapture: (event: React.KeyboardEvent) => event.preventDefault() },
        React.createElement(Row, { bindings: [{ keys: ["Space"], run: peek }] })
      )
    )

    fireEvent.keyDown(screen.getByRole("button"), { key: " " })

    expect(peek).not.toHaveBeenCalled()
  })

  it("ignores keys no binding names", () => {
    const peek = vi.fn()
    render(React.createElement(Row, { bindings: [{ keys: ["Space"], run: peek }] }))

    fireEvent.keyDown(screen.getByRole("button"), { key: "Enter" })

    expect(peek).not.toHaveBeenCalled()
  })

  it("passes a key press a binding declines with when to the next binding for that key", () => {
    const closePeek = vi.fn()
    const clearSelection = vi.fn()
    render(
      React.createElement(Row, {
        bindings: [
          { keys: ["Escape"], when: () => false, run: closePeek },
          { keys: ["Escape"], run: clearSelection },
        ],
      })
    )

    fireEvent.keyDown(screen.getByRole("button", { name: "Row" }), { key: "Escape" })

    expect(closePeek).not.toHaveBeenCalled()
    expect(clearSelection).toHaveBeenCalledOnce()
  })
})
