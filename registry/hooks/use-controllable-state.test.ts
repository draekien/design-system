import { act, renderHook } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import { useControllableState } from "@/hooks/use-controllable-state.ts"

describe("useControllableState", () => {
  it("holds the value itself while uncontrolled and reports each change", () => {
    const onChange = vi.fn()
    const { result } = renderHook(() =>
      useControllableState({ value: undefined, defaultValue: "draft", onChange })
    )

    act(() => result.current[1]("sent"))

    expect(result.current[0]).toBe("sent")
    expect(onChange).toHaveBeenCalledWith("sent")
  })

  it("keeps the controlled value until the caller changes it", () => {
    const onChange = vi.fn()
    const { result, rerender } = renderHook(
      ({ value }) => useControllableState({ value, defaultValue: "draft", onChange }),
      { initialProps: { value: "draft" } }
    )

    act(() => result.current[1]("sent"))
    expect(result.current[0]).toBe("draft")
    expect(onChange).toHaveBeenCalledWith("sent")

    rerender({ value: "sent" })
    expect(result.current[0]).toBe("sent")
  })

  it("treats null as a controlled value", () => {
    const { result } = renderHook(() =>
      useControllableState<string | null>({ value: null, defaultValue: "REC-104" })
    )

    act(() => result.current[1]("REC-105"))

    expect(result.current[0]).toBeNull()
  })

  it("applies two updater calls in one event in order", () => {
    const { result } = renderHook(() => useControllableState({ value: undefined, defaultValue: 1 }))

    act(() => {
      result.current[1]((count) => count + 1)
      result.current[1]((count) => count * 10)
    })

    expect(result.current[0]).toBe(20)
  })
})
