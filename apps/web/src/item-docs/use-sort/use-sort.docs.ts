import { type LibDocs, requireSource } from "../item-docs.ts"
import { UseSortTable } from "./use-sort.table.example.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const useSortDocs: LibDocs = {
  kind: "lib",
  usage: {
    imports: `import { useSort, useSortHeader, useSortValue } from "@/hooks/use-sort"`,
    code: `function HeaderCell({ sortState, column }) {
  const { headerProps, buttonProps } = useSortHeader(sortState, column.key)
  return (
    <th {...headerProps}>
      <Button {...buttonProps}>{column.name}</Button>
    </th>
  )
}`,
    description: `The hook holds only the sort; order the rows by useSortValue(sortState) yourself, or with TanStack Table.`,
  },
  examples: [
    {
      name: "use-sort-table",
      title: "Table",
      description: `Header buttons that sort a table ascending, then descending.`,
      Preview: UseSortTable,
      source: requireSource(sources, "./use-sort.table.example.tsx"),
    },
  ],
  api: [
    {
      kind: "function",
      name: "useSort",
      signature: `useSort({ sort?, defaultSort?, onSortChange? }): SortState`,
      description: `Returns one object that never changes, holding the sorted column and direction; sortBy(column) sorts a new column ascending and flips one already sorted ascending.`,
    },
    {
      kind: "function",
      name: "useSortHeader",
      signature: `useSortHeader(sortState: SortState, column: string): { direction, headerProps, buttonProps }`,
      description: `The direction column is sorted in, or null; headerProps holds aria-sort for the header cell and buttonProps the onClick for its button.`,
    },
    {
      kind: "function",
      name: "useSortValue",
      signature: `useSortValue(sortState: SortState): { column, direction } | null`,
      description: `The sort, for ordering the rows; re-renders on each change to it.`,
    },
  ],
}
