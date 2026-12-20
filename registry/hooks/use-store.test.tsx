import { act, render, renderHook, screen } from "@testing-library/react"
import * as React from "react"
import { renderToString } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"
import { createStore, type Store, useControllableStore, useStoreValue } from "@/hooks/use-store.ts"

describe("createStore", () => {
  it("tells each listener about a change until it unsubscribes", () => {
    const store = createStore(0)
    const listener = vi.fn()
    const subscription = store.subscribe(listener)

    store.set(1)
    store.set((previous) => previous + 1)
    subscription.unsubscribe()
    store.set(3)

    expect(listener).toHaveBeenCalledTimes(2)
    expect(store.get()).toBe(3)
  })

  it("tells no listener when the value does not change", () => {
    const store = createStore("REC-104")
    const listener = vi.fn()
    store.subscribe(listener)

    store.set("REC-104")

    expect(listener).not.toHaveBeenCalled()
  })
})

describe("useStoreValue", () => {
  const renders = { "REC-104": 0, "REC-105": 0 }

  function Row({ store, value }: { store: Store<string | null>; value: "REC-104" | "REC-105" }) {
    renders[value] += 1
    const isActive = useStoreValue(store, () => store.get() === value)
    return React.createElement("p", null, `${value} ${isActive ? "active" : "idle"}`)
  }

  it("renders again only the components whose read value changed", () => {
    const store = createStore<string | null>(null)
    render(
      React.createElement(
        React.Fragment,
        null,
        React.createElement(Row, { store, value: "REC-104" }),
        React.createElement(Row, { store, value: "REC-105" })
      )
    )
    renders["REC-104"] = 0
    renders["REC-105"] = 0

    act(() => store.set("REC-104"))

    expect(screen.getByText("REC-104 active")).toBeDefined()
    expect(renders).toEqual({ "REC-104": 1, "REC-105": 0 })
  })

  it("reads a TanStack-shaped store whose subscribe returns an unsubscribe object", () => {
    const store = createStore(2)
    const atom: Store<number> = {
      get: store.get,
      subscribe: (listener) => store.subscribe(listener),
    }
    const { result } = renderHook(() => useStoreValue(atom, atom.get))

    act(() => store.set(3))

    expect(result.current).toBe(3)
  })

  it("renders on the server from the store's current value", () => {
    const store = createStore("REC-104")
    function Peeked() {
      return React.createElement("p", null, useStoreValue(store, store.get))
    }

    expect(renderToString(React.createElement(Peeked))).toContain("REC-104")
  })
})

describe("useControllableStore", () => {
  it("holds the value itself until the caller controls it", () => {
    const onChange = vi.fn()
    const { result } = renderHook(() =>
      useControllableStore({ value: undefined, defaultValue: 1, onChange })
    )

    act(() => result.current.set((previous) => previous + 1))

    expect(result.current.get()).toBe(2)
    expect(onChange).toHaveBeenCalledWith(2)
  })

  it("takes a controlled value after the render that passes it, and only reports a set", () => {
    const onChange = vi.fn()
    const { result, rerender } = renderHook(
      ({ value }: { value: number }) => useControllableStore({ value, defaultValue: 0, onChange }),
      { initialProps: { value: 1 } }
    )

    act(() => result.current.set(5))
    expect(result.current.get()).toBe(1)
    expect(onChange).toHaveBeenCalledWith(5)

    rerender({ value: 5 })
    expect(result.current.get()).toBe(5)
  })

  it("applies two updates in one event to the latest value", () => {
    const { result } = renderHook(() =>
      useControllableStore<ReadonlyArray<string>>({ value: undefined, defaultValue: [] })
    )

    act(() => {
      result.current.set((previous) => [...previous, "REC-104"])
      result.current.set((previous) => [...previous, "REC-105"])
    })

    expect(result.current.get()).toEqual(["REC-104", "REC-105"])
  })

  it("drops a change the caller did not take before the next event updates", async () => {
    const onChange = vi.fn()
    const { result } = renderHook(() =>
      useControllableStore<string | null>({ value: "INV-2038", defaultValue: null, onChange })
    )

    act(() => result.current.set("INV-2038:lines-error"))
    await Promise.resolve()
    act(() => result.current.set((previous) => (previous === "INV-2038" ? null : "INV-2038")))

    expect(onChange).toHaveBeenLastCalledWith(null)
  })

  it("takes a controlled array built in render without rendering again forever", () => {
    function Selected({ ids }: { ids: ReadonlyArray<string> }) {
      const store = useControllableStore({ value: [...ids], defaultValue: [] })
      const value = useStoreValue(store, store.get)
      return <p>{value.join(", ")}</p>
    }
    const { rerender } = render(<Selected ids={["REC-104"]} />)

    rerender(<Selected ids={["REC-104"]} />)
    rerender(<Selected ids={["REC-104", "REC-103"]} />)

    expect(screen.getByText("REC-104, REC-103")).toBeTruthy()
  })
})
