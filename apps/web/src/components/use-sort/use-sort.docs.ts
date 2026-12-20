import { type LibDocs, requireSource } from "../item-docs.ts"
import { UseSortTable } from "./use-sort-table.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const useSortDocs: LibDocs = {
  kind: "lib",
  usage: {
    imports: `import { useSort } from "@/hooks/use-sort"`,
    code: `<th {...sort.getHeaderProps("amount")}>
  <Button {...sort.getButtonProps("amount")}>Amount</Button>
</th>`,
    description: `The hook holds only the sort; order the rows by sort yourself, or with TanStack Table.`,
  },
  examples: [
    {
      name: "use-sort-table",
      title: "Table",
      description: `Header buttons that sort a table ascending, then descending.`,
      Preview: UseSortTable,
      source: requireSource(sources, "./use-sort-table.tsx"),
    },
  ],
  api: [
    {
      kind: "function",
      name: "useSort",
      signature: `useSort({ sort?, defaultSort?, onSortChange? }): SortState`,
      description: `Holds the sorted column and direction; sortBy(column) sorts a new column ascending and flips one already sorted ascending.`,
    },
    {
      kind: "function",
      name: "getHeaderProps",
      signature: `sort.getHeaderProps(column: string): { aria-sort? }`,
      description: `Props for the header cell of column: aria-sort while it is the sorted column.`,
    },
    {
      kind: "function",
      name: "getButtonProps",
      signature: `sort.getButtonProps(column: string): { onClick }`,
      description: `Props for the button that sorts by column.`,
    },
  ],
}
