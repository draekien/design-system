import { useControllableState } from "@/hooks/use-controllable-state"

/** The keys that expand and collapse a group: → expands, ← collapses, Enter or Space toggles. */
export const expansionKeys = {
  expand: ["ArrowRight"],
  collapse: ["ArrowLeft"],
  toggle: ["Enter", "Space"],
} as const

/** Options for {@link useExpansion}. */
export type UseExpansionOptions = {
  /** Pass with `onExpandedValuesChange` to control which values are expanded. */
  expandedValues?: ReadonlyArray<string> | undefined
  defaultExpandedValues?: ReadonlyArray<string> | undefined
  onExpandedValuesChange?: ((values: ReadonlyArray<string>) => void) | undefined
}

/** Props for the control that expands one value. */
export type ExpansionTriggerProps = {
  "aria-expanded": boolean
  onClick: () => void
}

/** What {@link useExpansion} returns. */
export type Expansion = {
  expandedValues: ReadonlyArray<string>
  isExpanded: (value: string) => boolean
  setExpanded: (value: string, isExpanded: boolean) => void
  toggle: (value: string) => void
  getTriggerProps: (value: string) => ExpansionTriggerProps
}

/** Holds which groups, rows or sections are expanded. */
export function useExpansion({
  expandedValues: expandedValuesProp,
  defaultExpandedValues = [],
  onExpandedValuesChange,
}: UseExpansionOptions = {}): Expansion {
  const [expandedValues, setExpandedValues] = useControllableState({
    value: expandedValuesProp,
    defaultValue: defaultExpandedValues,
    onChange: onExpandedValuesChange,
  })
  const isExpanded = (value: string) => expandedValues.includes(value)

  function setExpanded(value: string, expand: boolean) {
    if (isExpanded(value) === expand) {
      return
    }
    setExpandedValues((previous) =>
      expand
        ? [...previous.filter((expanded) => expanded !== value), value]
        : previous.filter((expanded) => expanded !== value)
    )
  }

  const toggle = (value: string) =>
    setExpandedValues((previous) =>
      previous.includes(value)
        ? previous.filter((expanded) => expanded !== value)
        : [...previous, value]
    )

  return {
    expandedValues,
    isExpanded,
    setExpanded,
    toggle,
    getTriggerProps: (value) => ({
      "aria-expanded": isExpanded(value),
      onClick: () => toggle(value),
    }),
  }
}
