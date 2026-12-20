import { act, renderHook } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import { useSort, useSortHeader, useSortValue } from "@/hooks/use-sort.ts"

describe("useSort", () => {
  it("sorts a new column ascending, then flips it on each press", () => {
    const onSortChange = vi.fn()
    const { result } = renderHook(() => {
      const sort = useSort({ onSortChange })
      return { sort, value: useSortValue(sort), amount: useSortHeader(sort, "amount") }
    })

    act(() => result.current.amount.buttonProps.onClick())
    expect(result.current.value).toEqual({ column: "amount", direction: "ascending" })

    act(() => result.current.sort.sortBy("amount"))
    expect(result.current.value).toEqual({ column: "amount", direction: "descending" })

    act(() => result.current.sort.sortBy("amount"))
    expect(onSortChange).toHaveBeenLastCalledWith({ column: "amount", direction: "ascending" })
  })

  it("starts another column ascending", () => {
    const { result } = renderHook(() =>
      useSort({ defaultSort: { column: "amount", direction: "descending" } })
    )

    act(() => result.current.sortBy("due"))

    expect(result.current.getSort()).toEqual({ column: "due", direction: "ascending" })
  })

  it("gives only the sorted column a direction and aria-sort", () => {
    const { result } = renderHook(() => {
      const sort = useSort({ defaultSort: { column: "amount", direction: "descending" } })
      return { amount: useSortHeader(sort, "amount"), due: useSortHeader(sort, "due") }
    })

    expect(result.current.amount.direction).toBe("descending")
    expect(result.current.amount.headerProps).toEqual({ "aria-sort": "descending" })
    expect(result.current.due.direction).toBeNull()
    expect(result.current.due.headerProps).toEqual({})
  })
})
