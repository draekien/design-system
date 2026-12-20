import { act, renderHook } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import {
  useIsSelected,
  useSelectedValues,
  useSelection,
  useSelectionCheckbox,
} from "@/hooks/use-selection.ts"

const noValues: ReadonlyArray<string> = []

describe("useSelection", () => {
  it("selects a value and deselects it on the second toggle", () => {
    const { result } = renderHook(() => {
      const selection = useSelection()
      return { selection, isSelected: useIsSelected(selection, "REC-104") }
    })

    act(() => result.current.selection.toggle(["REC-104"]))
    expect(result.current.isSelected).toBe(true)

    act(() => result.current.selection.toggle(["REC-104"]))
    expect(result.current.isSelected).toBe(false)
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
    const group = ["REC-104", "REC-105"]
    const { result } = renderHook(() => {
      const selection = useSelection()
      return { selection, checkbox: useSelectionCheckbox(selection, group) }
    })

    expect(result.current.checkbox).toMatchObject({ checked: false, indeterminate: false })

    act(() => result.current.selection.toggle(["REC-104"]))
    expect(result.current.checkbox).toMatchObject({ checked: false, indeterminate: true })

    act(() => result.current.checkbox.onCheckedChange())
    expect(result.current.checkbox).toMatchObject({ checked: true, indeterminate: false })
  })

  it("draws an empty group's checkbox unchecked", () => {
    const { result } = renderHook(() => useSelectionCheckbox(useSelection(), []))

    expect(result.current.checked).toBe(false)
  })

  it("clears the selection", () => {
    const { result } = renderHook(() => {
      const selection = useSelection({ defaultSelectedValues: ["REC-104"] })
      return { selection, values: useSelectedValues(selection) }
    })

    act(() => result.current.selection.clear())

    expect(result.current.values).toEqual([])
  })

  it("keeps both values when two are toggled in one event", () => {
    const { result } = renderHook(() => useSelection())

    act(() => {
      result.current.toggle(["REC-104"])
      result.current.toggle(["REC-103"])
    })

    expect(result.current.getSelectedValues()).toEqual(["REC-104", "REC-103"])
  })

  it("follows a controlled selection and only reports a toggle", () => {
    const onSelectedValuesChange = vi.fn()
    const { result, rerender } = renderHook(
      ({ selectedValues }: { selectedValues: ReadonlyArray<string> }) => {
        const selection = useSelection({ selectedValues, onSelectedValuesChange })
        return { selection, isSelected: useIsSelected(selection, "REC-104") }
      },
      { initialProps: { selectedValues: noValues } }
    )

    act(() => result.current.selection.toggle(["REC-104"]))
    expect(onSelectedValuesChange).toHaveBeenLastCalledWith(["REC-104"])
    expect(result.current.isSelected).toBe(false)

    rerender({ selectedValues: ["REC-104"] })
    expect(result.current.isSelected).toBe(true)
  })

  it("returns the same object on every render", () => {
    const { result, rerender } = renderHook(() => useSelection())
    const first = result.current

    rerender()

    expect(result.current).toBe(first)
  })
})
