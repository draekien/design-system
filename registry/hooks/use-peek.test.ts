import { act, renderHook } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import { usePeek } from "@/hooks/use-peek.ts"

describe("usePeek", () => {
  it("opens peek from a trigger, moves it to another value and closes it", () => {
    const onPeekValueChange = vi.fn()
    const { result } = renderHook(() => usePeek({ onPeekValueChange }))

    act(() => result.current.getTriggerProps("REC-104").onClick())
    expect(result.current.isPeeked("REC-104")).toBe(true)
    expect(result.current.getTriggerProps("REC-104")["aria-expanded"]).toBe(true)

    act(() => result.current.open("REC-105"))
    expect(result.current.peekValue).toBe("REC-105")

    act(() => result.current.close())
    expect(result.current.peekValue).toBeNull()
    expect(onPeekValueChange.mock.calls).toEqual([["REC-104"], ["REC-105"], [null]])
  })

  it("closes peek when the peeked value's trigger is pressed again", () => {
    const { result } = renderHook(() => usePeek({ defaultPeekValue: "REC-104" }))

    act(() => result.current.toggle("REC-104"))

    expect(result.current.peekValue).toBeNull()
  })

  it("leaves a controlled closed peek closed until the caller opens it", () => {
    const { result } = renderHook(() => usePeek({ peekValue: null }))

    act(() => result.current.open("REC-104"))

    expect(result.current.peekValue).toBeNull()
  })

  it("moves an open peek to the value focus moves to, and leaves a closed peek closed", () => {
    const onPeekValueChange = vi.fn()
    const { result } = renderHook(() => usePeek({ onPeekValueChange }))

    act(() => result.current.follow("REC-104"))
    expect(result.current.peekValue).toBeNull()
    expect(onPeekValueChange).not.toHaveBeenCalled()

    act(() => result.current.open("REC-104"))
    act(() => result.current.follow("REC-105"))
    expect(result.current.peekValue).toBe("REC-105")
  })
})
