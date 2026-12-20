import { act, renderHook } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import { useSelection } from "@/hooks/use-selection.ts"

describe("useSelection", () => {
  it("selects a value and deselects it on the second toggle", () => {
    const { result } = renderHook(() => useSelection())

    act(() => result.current.toggle(["REC-104"]))
    expect(result.current.isSelected("REC-104")).toBe(true)

    act(() => result.current.toggle(["REC-104"]))
    expect(result.current.isSelected("REC-104")).toBe(false)
  })

  it("selects the rest of a partly selected group, then deselects the whole group", () => {
    const onSelectedValuesChange = vi.fn()
    const { result } = renderHook(() =>
      useSelection({ defaultSelectedValues: ["REC-104"], onSelectedValuesChange })
    )

    act(() => result.current.toggle(["REC-104", "REC-105"]))
    expect(onSelectedValuesChange).toHaveBeenLastCalledWith(["REC-104", "REC-105"])

    act(() => result.current.toggle(["REC-104", "REC-105"]))
    expect(onSelectedValuesChange).toHaveBeenLastCalledWith([])
  })

  it("draws a group's checkbox unchecked, indeterminate, then checked", () => {
    const { result } = renderHook(() => useSelection())
    const group = ["REC-104", "REC-105"]

    expect(result.current.getCheckboxProps(group)).toMatchObject({
      checked: false,
      indeterminate: false,
    })

    act(() => result.current.toggle(["REC-104"]))
    expect(result.current.getCheckboxProps(group)).toMatchObject({
      checked: false,
      indeterminate: true,
    })

    act(() => result.current.getCheckboxProps(group).onCheckedChange())
    expect(result.current.getCheckboxProps(group)).toMatchObject({
      checked: true,
      indeterminate: false,
    })
  })

  it("draws an empty group's checkbox unchecked", () => {
    const { result } = renderHook(() => useSelection())

    expect(result.current.getCheckboxProps([]).checked).toBe(false)
  })

  it("clears the selection", () => {
    const { result } = renderHook(() => useSelection({ defaultSelectedValues: ["REC-104"] }))

    act(() => result.current.clear())

    expect(result.current.selectedValues).toEqual([])
  })

  it("keeps both values when two are toggled in one event", () => {
    const { result } = renderHook(() => useSelection())

    act(() => {
      result.current.toggle(["REC-104"])
      result.current.toggle(["REC-103"])
    })

    expect(result.current.selectedValues).toEqual(["REC-104", "REC-103"])
  })
})
