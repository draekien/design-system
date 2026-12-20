import { useControllableState } from "@/hooks/use-controllable-state"

/** The keys the design rules give selection: X or Shift+Space toggles, Esc clears. */
export const selectionKeys = {
  toggle: ["X", "Shift+Space"],
  clear: ["Escape"],
} as const

/** Options for {@link useSelection}. */
export type UseSelectionOptions = {
  /** Pass with `onSelectedValuesChange` to control the selection. */
  selectedValues?: ReadonlyArray<string> | undefined
  defaultSelectedValues?: ReadonlyArray<string> | undefined
  onSelectedValuesChange?: ((values: ReadonlyArray<string>) => void) | undefined
}

/** Props for a checkbox that selects `values`, shaped for `Checkbox`. */
export type SelectionCheckboxProps = {
  checked: boolean
  indeterminate: boolean
  onCheckedChange: () => void
}

/** What {@link useSelection} returns. */
export type Selection = {
  selectedValues: ReadonlyArray<string>
  isSelected: (value: string) => boolean
  /** Deselects `values` when all of them are selected; otherwise selects the ones that are not. */
  toggle: (values: ReadonlyArray<string>) => void
  clear: () => void
  /** Checked when every one of `values` is selected, indeterminate when only some are. */
  getCheckboxProps: (values: ReadonlyArray<string>) => SelectionCheckboxProps
}

/** Holds which values are selected, for a list, a table, a group of chips or any set of items. */
export function useSelection({
  selectedValues: selectedValuesProp,
  defaultSelectedValues = [],
  onSelectedValuesChange,
}: UseSelectionOptions = {}): Selection {
  const [selectedValues, setSelectedValues] = useControllableState({
    value: selectedValuesProp,
    defaultValue: defaultSelectedValues,
    onChange: onSelectedValuesChange,
  })
  const selected = new Set(selectedValues)

  function toggle(values: ReadonlyArray<string>) {
    const toggled = new Set(values)
    setSelectedValues((previous) => {
      const isSelected = new Set(previous)
      return values.every((value) => isSelected.has(value))
        ? previous.filter((value) => !toggled.has(value))
        : [...previous, ...values.filter((value) => !isSelected.has(value))]
    })
  }

  return {
    selectedValues,
    isSelected: (value) => selected.has(value),
    toggle,
    clear: () => setSelectedValues([]),
    getCheckboxProps: (values) => {
      const count = values.filter((value) => selected.has(value)).length
      return {
        checked: values.length > 0 && count === values.length,
        indeterminate: count > 0 && count < values.length,
        onCheckedChange: () => toggle(values),
      }
    },
  }
}
