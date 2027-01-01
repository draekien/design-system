import { type LibDocs, requireSource } from "../item-docs.ts"
import { UseSelectionGroup } from "./use-selection.group.example.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const useSelectionDocs: LibDocs = {
  kind: "lib",
  usage: {
    imports: `import { selectionKeys, useIsSelected, useSelection, useSelectionCheckbox } from "@/hooks/use-selection"`,
    code: `const selection = useSelection()

function RecordRow({ selection, record }) {
  return <Checkbox {...useSelectionCheckbox(selection, [record.id])} />
}`,
    description: `Call the per-value hooks in each row, so a toggle renders only the rows it changes. selectionKeys holds the design rules' keys: X and Shift+Space toggle, Control+A or Meta+A selects all, Esc clears. Bind them with useKeyBindings; useSelectionClear binds Esc on a SelectionBar.`,
  },
  examples: [
    {
      name: "use-selection-group",
      title: "Group",
      description: `A group checkbox that turns indeterminate while only some of its records are selected.`,
      Preview: UseSelectionGroup,
      source: requireSource(sources, "./use-selection.group.example.tsx"),
    },
  ],
  api: [
    {
      kind: "function",
      name: "useSelection",
      signature: `useSelection({ selectedValues?, defaultSelectedValues?, onSelectedValuesChange? }): Selection`,
      description: `Returns one object that never changes, holding the selected values; toggle(values) deselects them when all are selected and otherwise selects the rest. Reading it does not re-render the component that called useSelection.`,
    },
    {
      kind: "function",
      name: "useSelectionCheckbox",
      signature: `useSelectionCheckbox(selection: Selection, values: ReadonlyArray<string>): { checked, indeterminate, onCheckedChange }`,
      description: `Props for a Checkbox that selects values: checked when all are selected, indeterminate when only some are. Re-renders only when that changes.`,
    },
    {
      kind: "function",
      name: "useIsSelected",
      signature: `useIsSelected(selection: Selection, value: string): boolean`,
      description: `Whether value is selected; re-renders only when that changes.`,
    },
    {
      kind: "function",
      name: "useSelectedValues",
      signature: `useSelectedValues(selection: Selection): ReadonlyArray<string>`,
      description: `Every selected value; re-renders on each change to the selection.`,
    },
    {
      kind: "function",
      name: "useSelectionClear",
      signature: `useSelectionClear({ onClear, keys? }): { onClear, onKeyDown, clearShortcut }`,
      description: `Props for a SelectionBar: Esc from a control inside it clears, while Esc in its menu or on an open tooltip only closes that. keys replaces selectionKeys.clear.`,
    },
  ],
}
