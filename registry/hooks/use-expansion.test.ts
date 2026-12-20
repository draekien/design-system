import { act, renderHook } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import { useExpansion } from "@/hooks/use-expansion.ts"

describe("useExpansion", () => {
  it("expands and collapses a value from its trigger", () => {
    const { result } = renderHook(() => useExpansion())

    expect(result.current.getTriggerProps("approved")["aria-expanded"]).toBe(false)

    act(() => result.current.getTriggerProps("approved").onClick())
    expect(result.current.isExpanded("approved")).toBe(true)
    expect(result.current.getTriggerProps("approved")["aria-expanded"]).toBe(true)

    act(() => result.current.toggle("approved"))
    expect(result.current.isExpanded("approved")).toBe(false)
  })

  it("keeps other expanded values when one changes", () => {
    const { result } = renderHook(() => useExpansion({ defaultExpandedValues: ["in-review"] }))

    act(() => result.current.setExpanded("approved", true))

    expect(result.current.expandedValues).toEqual(["in-review", "approved"])
  })

  it("does not report a change when the value is already in that state", () => {
    const onExpandedValuesChange = vi.fn()
    const { result } = renderHook(() =>
      useExpansion({ defaultExpandedValues: ["approved"], onExpandedValuesChange })
    )

    act(() => result.current.setExpanded("approved", true))

    expect(onExpandedValuesChange).not.toHaveBeenCalled()
  })

  it("keeps both values when two expand in one event", () => {
    const onExpandedValuesChange = vi.fn()
    const { result } = renderHook(() => useExpansion({ onExpandedValuesChange }))

    act(() => {
      result.current.setExpanded("in-review", true)
      result.current.setExpanded("approved", true)
    })

    expect(result.current.expandedValues).toEqual(["in-review", "approved"])
    expect(onExpandedValuesChange).toHaveBeenLastCalledWith(["in-review", "approved"])
  })
})
