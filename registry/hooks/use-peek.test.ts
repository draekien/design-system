import { act, renderHook } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import { usePeek, usePeekTrigger, usePeekValue } from "@/hooks/use-peek.ts"

describe("usePeek", () => {
  it("opens peek from a trigger, moves it to another value and closes it", () => {
    const onPeekValueChange = vi.fn()
    const { result } = renderHook(() => {
      const peek = usePeek({ onPeekValueChange })
      return { peek, value: usePeekValue(peek), trigger: usePeekTrigger(peek, "REC-104") }
    })

    act(() => result.current.trigger.onClick())
    expect(result.current.value).toBe("REC-104")
    expect(result.current.trigger["aria-expanded"]).toBe(true)

    act(() => result.current.peek.open("REC-105"))
    expect(result.current.value).toBe("REC-105")
    expect(result.current.trigger["aria-expanded"]).toBe(false)

    act(() => result.current.peek.close())
    expect(result.current.value).toBeNull()
    expect(onPeekValueChange.mock.calls).toEqual([["REC-104"], ["REC-105"], [null]])
  })

  it("closes peek when the peeked value's trigger is pressed again", () => {
    const { result } = renderHook(() => usePeek({ defaultPeekValue: "REC-104" }))

    act(() => result.current.toggle("REC-104"))

    expect(result.current.getPeekValue()).toBeNull()
  })

  it("leaves a controlled closed peek closed until the caller opens it", () => {
    const { result } = renderHook(() => usePeek({ peekValue: null }))

    act(() => result.current.open("REC-104"))

    expect(result.current.getPeekValue()).toBeNull()
  })

  it("moves an open peek to the value focus moves to, and leaves a closed peek closed", () => {
    const onPeekValueChange = vi.fn()
    const { result } = renderHook(() => usePeek({ onPeekValueChange }))

    act(() => result.current.follow("REC-104"))
    expect(result.current.getPeekValue()).toBeNull()
    expect(onPeekValueChange).not.toHaveBeenCalled()

    act(() => result.current.open("REC-104"))
    act(() => result.current.follow("REC-105"))
    expect(result.current.getPeekValue()).toBe("REC-105")
  })
})
