import { act, renderHook } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import { useSort } from "@/hooks/use-sort.ts"

describe("useSort", () => {
  it("sorts a new column ascending, then flips it on each press", () => {
    const onSortChange = vi.fn()
    const { result } = renderHook(() => useSort({ onSortChange }))

    act(() => result.current.getButtonProps("amount").onClick())
    expect(result.current.sort).toEqual({ column: "amount", direction: "ascending" })

    act(() => result.current.sortBy("amount"))
    expect(result.current.sort).toEqual({ column: "amount", direction: "descending" })

    act(() => result.current.sortBy("amount"))
    expect(onSortChange).toHaveBeenLastCalledWith({ column: "amount", direction: "ascending" })
  })

  it("starts another column ascending", () => {
    const { result } = renderHook(() =>
      useSort({ defaultSort: { column: "amount", direction: "descending" } })
    )

    act(() => result.current.sortBy("due"))

    expect(result.current.sort).toEqual({ column: "due", direction: "ascending" })
  })

  it("marks only the sorted column's header with aria-sort", () => {
    const { result } = renderHook(() =>
      useSort({ defaultSort: { column: "amount", direction: "descending" } })
    )

    expect(result.current.getHeaderProps("amount")).toEqual({ "aria-sort": "descending" })
    expect(result.current.getHeaderProps("due")).toEqual({})
  })
})
