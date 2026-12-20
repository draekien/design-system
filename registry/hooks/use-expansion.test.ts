import { act, renderHook } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import { useExpansion, useExpansionTrigger, useIsExpanded } from "@/hooks/use-expansion.ts"

const noValues: ReadonlyArray<string> = []

describe("useExpansion", () => {
  it("expands and collapses a value from its trigger", () => {
    const { result } = renderHook(() => {
      const expansion = useExpansion()
      return { expansion, trigger: useExpansionTrigger(expansion, "approved") }
    })

    expect(result.current.trigger["aria-expanded"]).toBe(false)

    act(() => result.current.trigger.onClick())
    expect(result.current.trigger["aria-expanded"]).toBe(true)

    act(() => result.current.expansion.toggle("approved"))
    expect(result.current.trigger["aria-expanded"]).toBe(false)
  })

  it("keeps other expanded values when one changes", () => {
    const { result } = renderHook(() => useExpansion({ defaultExpandedValues: ["in-review"] }))

    act(() => result.current.setExpanded("approved", true))

    expect(result.current.getExpandedValues()).toEqual(["in-review", "approved"])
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

    expect(result.current.getExpandedValues()).toEqual(["in-review", "approved"])
    expect(onExpandedValuesChange).toHaveBeenLastCalledWith(["in-review", "approved"])
  })

  it("follows controlled expanded values", () => {
    const { result, rerender } = renderHook(
      ({ expandedValues }: { expandedValues: ReadonlyArray<string> }) =>
        useIsExpanded(useExpansion({ expandedValues }), "approved"),
      { initialProps: { expandedValues: noValues } }
    )

    expect(result.current).toBe(false)
    rerender({ expandedValues: ["approved"] })
    expect(result.current).toBe(true)
  })
})
