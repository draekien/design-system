import { type LibDocs, requireSource } from "../item-docs.ts"
import { UseSelectionGroup } from "./use-selection-group.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const useSelectionDocs: LibDocs = {
  kind: "lib",
  usage: {
    imports: `import { selectionKeys, useSelection } from "@/hooks/use-selection"`,
    code: `const selection = useSelection()

<Checkbox {...selection.getCheckboxProps([record.id])} />`,
    description: `selectionKeys holds the design rules' keys: X and Shift+Space toggle, Esc clears. Bind them with useKeyBindings.`,
  },
  examples: [
    {
      name: "use-selection-group",
      title: "Group",
      description: `A group checkbox that turns indeterminate while only some of its records are selected.`,
      Preview: UseSelectionGroup,
      source: requireSource(sources, "./use-selection-group.tsx"),
    },
  ],
  api: [
    {
      kind: "function",
      name: "useSelection",
      signature: `useSelection({ selectedValues?, defaultSelectedValues?, onSelectedValuesChange? }): Selection`,
      description: `Holds the selected values; toggle(values) deselects them when all are selected and otherwise selects the rest.`,
    },
    {
      kind: "function",
      name: "getCheckboxProps",
      signature: `selection.getCheckboxProps(values: ReadonlyArray<string>): { checked, indeterminate, onCheckedChange }`,
      description: `Props for a Checkbox that selects values: checked when all are selected, indeterminate when only some are.`,
    },
  ],
}
