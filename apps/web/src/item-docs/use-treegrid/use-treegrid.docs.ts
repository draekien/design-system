import { type LibDocs, requireSource } from "../item-docs.ts"
import { UseTreegridInvoices } from "./use-treegrid.invoices.example.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const useTreegridDocs: LibDocs = {
  kind: "lib",
  usage: {
    imports: `import { useSelection } from "@/hooks/use-selection"
import { useTreegrid, useTreegridRow } from "@/hooks/use-treegrid"`,
    code: `const selection = useSelection()
const grid = useTreegrid({ selection })

<Table {...grid.getTableProps()}>
  <TableBody>
    {invoices.map((invoice) => (
      <InvoiceRow key={invoice.id} grid={grid} invoice={invoice} />
    ))}
  </TableBody>
</Table>

function InvoiceRow({ grid, invoice }) {
  const row = useTreegridRow(grid, invoice.id)
  return (
    <TableRow {...row.rowProps}>
      <TableCell>
        <TableRowSelect label="Select" {...row.selectProps} />
      </TableCell>
      <TableHead>{invoice.customer}</TableHead>
    </TableRow>
  )
}`,
    description: `Render each row in its own component, so a change renders again only the rows whose state it changes. Leave a state out of useTreegrid to leave its keys out. Pass keys to replace one, such as keys: { peek: ["P"] }, or [] to turn it off.`,
  },
  examples: [
    {
      name: "use-treegrid-invoices",
      title: "Invoices",
      description: `Sorting, selection, peek and the keyboard model on a flat table, with the peeked invoice's preview below it.`,
      Preview: UseTreegridInvoices,
      source: requireSource(sources, "./use-treegrid.invoices.example.tsx"),
    },
  ],
  api: [
    {
      kind: "function",
      name: "useTreegrid",
      signature: `useTreegrid({ selection?, expansion?, peek?, selectableValues?, keys? }): Treegrid`,
      description: `Makes a table's body rows one tab stop and binds the design rules' keys to the selection, expansion and peek you pass, coordinating them: Esc closes peek before it clears the selection, and collapsing a row closes peek on a row inside it. Pass selectableValues, the value of every selectable row, to bind Control+A and Meta+A. It never renders again when they change.`,
    },
    {
      kind: "function",
      name: "getTableProps",
      signature: `grid.getTableProps(): { ref, role, aria-multiselectable, data-roving-container }`,
      description: `Props for Table: it becomes a treegrid, multi-selectable when a selection is passed.`,
    },
    {
      kind: "function",
      name: "setExpanded",
      signature: `grid.setExpanded(value: string, expanded: boolean): void`,
      description: `Expands or collapses a row; collapsing it closes peek on a row inside it.`,
    },
    {
      kind: "function",
      name: "useTreegridRow",
      signature: `useTreegridRow(grid: Treegrid, value: string, options?: { expandable?, selectable? }): { rowProps, selectProps, expandProps }`,
      description: `Props for a body TableRow (rowProps), its TableRowSelect (selectProps) and its TableRowExpand (expandProps); a click on the row follows its TableRowLink. Set expandable on a row with children, and selectable: false on a row without a TableRowSelect. Renders again only when the row's selection, expansion, peek or tab stop changes.`,
    },
    {
      kind: "function",
      name: "useTreegridGroupRow",
      signature: `useTreegridGroupRow(grid: Treegrid, value: string, values: ReadonlyArray<string>, options?: { selectable? }): { rowProps, selectProps, expandProps }`,
      description: `Props for TableGroupRow, its TableRowSelect and its TableRowExpand; values are the group's rows, which X on the group row selects together.`,
    },
    {
      kind: "function",
      name: "useTreegridSortButton",
      signature: `useTreegridSortButton(grid: Treegrid): { tabIndex, onKeyDown }`,
      description: `Props for TableSortButton, spread after the sort's buttonProps: ← → move between headers and ↓ returns to the rows. Each is a tab stop while the body has no row to focus.`,
    },
  ],
}
