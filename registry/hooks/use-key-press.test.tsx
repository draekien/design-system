import { act, cleanup, fireEvent, renderHook } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { useKeyPress } from "./use-key-press.ts"

afterEach(() => {
  cleanup()
  document.body.replaceChildren()
})

const down = (key: string, init: KeyboardEventInit = {}, target: Element | Window = window) =>
  act(() => {
    fireEvent.keyDown(target, { key, ...init })
  })

const up = (key: string) =>
  act(() => {
    fireEvent.keyUp(window, { key })
  })

function renderChord(keys = ["K", "C"]) {
  const onMatch = vi.fn()
  const view = renderHook(() => useKeyPress({ hold: ["Control"], keys, onMatch }))
  return { onMatch, ...view }
}

describe("useKeyPress", () => {
  it("marks each drawn key while it is held", () => {
    const { result } = renderChord()

    down("Control", { ctrlKey: true })

    expect(result.current.keyProps("Control")).toEqual({ "data-pressed": "" })
    expect(result.current.keyProps("K")).toEqual({})

    up("Control")

    expect(result.current.keyProps("Control")).toEqual({})
  })

  it.each([
    ["in order", ["k", "c"]],
    ["in reverse", ["c", "k"]],
  ])("matches keys pressed %s while the modifier stays held", (_order, presses) => {
    const { result, onMatch } = renderChord()

    for (const key of presses) {
      down(key, { ctrlKey: true })
      up(key)
    }

    expect(onMatch).toHaveBeenCalledOnce()
    expect(result.current.groupProps["data-pressed"]).toBe("")
  })

  it("leaves the browser's action for a later key pressed on its own", () => {
    renderChord()

    expect(fireEvent.keyDown(window, { key: "c", ctrlKey: true })).toBe(true)
    expect(fireEvent.keyDown(window, { key: "k", ctrlKey: true })).toBe(false)
  })

  it("keeps cancelling the browser's action while a completed shortcut repeats", () => {
    const { onMatch } = renderChord(["S"])

    fireEvent.keyDown(window, { key: "s", ctrlKey: true })

    expect(fireEvent.keyDown(window, { key: "s", ctrlKey: true, repeat: true })).toBe(false)
    expect(onMatch).toHaveBeenCalledOnce()
  })

  it("keeps cancelling the browser's action while the last key of a shortcut is held", () => {
    const { onMatch } = renderChord(["K", "P"])

    fireEvent.keyDown(window, { key: "k", ctrlKey: true })
    fireEvent.keyDown(window, { key: "p", ctrlKey: true })

    expect(fireEvent.keyDown(window, { key: "p", ctrlKey: true, repeat: true })).toBe(false)
    expect(onMatch).toHaveBeenCalledOnce()
  })

  it("reads the typed letter with Alt on a layout that moves it", () => {
    const onMatch = vi.fn()
    renderHook(() => useKeyPress({ hold: ["Alt"], keys: ["A"], onMatch }))

    down("a", { code: "KeyQ", altKey: true })

    expect(onMatch).toHaveBeenCalledOnce()
  })

  it("matches a bare key while a checkbox has focus", () => {
    const onMatch = vi.fn()
    renderHook(() => useKeyPress({ keys: ["X"], onMatch }))
    const checkbox = document.body.appendChild(document.createElement("input"))
    checkbox.type = "checkbox"

    down("x", {}, checkbox)

    expect(onMatch).toHaveBeenCalledOnce()
  })

  it("releases a key whose character changed while it was held", () => {
    const { result } = renderHook(() => useKeyPress({ keys: ["/"] }))

    down("/", { code: "Slash" })
    act(() => {
      fireEvent.keyUp(window, { key: "?", code: "Slash" })
    })

    expect(result.current.keyProps("/")).toEqual({})
  })

  it("releases every key when Command is released", () => {
    const { result } = renderHook(() => useKeyPress({ keys: ["K"] }))

    down("k", { code: "KeyK", metaKey: true })
    up("Meta")

    expect(result.current.keyProps("K")).toEqual({})
  })

  it("leaves a key press another handler has taken", () => {
    const onMatch = vi.fn()
    renderHook(() => useKeyPress({ keys: ["X"], onMatch }))
    const row = document.body.appendChild(document.createElement("div"))
    row.addEventListener("keydown", (event) => event.preventDefault())

    down("x", {}, row)

    expect(onMatch).not.toHaveBeenCalled()
  })

  it("matches an Option shortcut by the physical key", () => {
    const onMatch = vi.fn()
    renderHook(() => useKeyPress({ hold: ["Alt"], keys: ["K"], onMatch }))

    down("˚", { code: "KeyK", altKey: true })

    expect(onMatch).toHaveBeenCalledOnce()
  })

  it("starts over when the modifier is released", () => {
    const { onMatch } = renderChord()

    down("k", { ctrlKey: true })
    up("Control")
    down("c", { ctrlKey: true })

    expect(onMatch).not.toHaveBeenCalled()
  })

  it("needs keys with no modifier to be down at once", () => {
    const onMatch = vi.fn()
    renderHook(() => useKeyPress({ keys: ["G", "I"], onMatch }))

    down("g")
    up("g")
    down("i")

    expect(onMatch).not.toHaveBeenCalled()
  })

  it("ignores a character typed in a field", () => {
    const onMatch = vi.fn()
    const { result } = renderHook(() => useKeyPress({ keys: ["X"], onMatch }))
    const input = document.body.appendChild(document.createElement("input"))

    down("x", {}, input)

    expect(onMatch).not.toHaveBeenCalled()
    expect(result.current.keyProps("X")).toEqual({})
  })

  it("releases every key when the window loses focus", () => {
    const { result } = renderChord()

    down("Control", { ctrlKey: true })
    act(() => {
      fireEvent.blur(window)
    })

    expect(result.current.keyProps("Control")).toEqual({})
  })

  it("celebrates only when asked, until the sweep ends", () => {
    const { result } = renderChord(["K"])

    down("k", { ctrlKey: true })

    expect(result.current.groupProps["data-celebrate"]).toBeUndefined()

    act(() => result.current.celebrate())

    expect(result.current.groupProps["data-celebrate"]).toBe("")

    act(() => result.current.groupProps.onAnimationEnd())

    expect(result.current.groupProps["data-celebrate"]).toBeUndefined()
  })
})
