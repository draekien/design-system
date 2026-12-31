import * as React from "react"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableRowLink,
  TableRowSelect,
  TableSelectAll,
  TableSortButton,
} from "@/components/table.tsx"
import { type Peek, usePeek, usePeekValue } from "@/hooks/use-peek.ts"
import {
  type Selection,
  useSelectedValues,
  useSelection,
  useSelectionCheckbox,
  useSelectionClear,
} from "@/hooks/use-selection.ts"
import { type SortState, useSort, useSortHeader, useSortValue } from "@/hooks/use-sort.ts"
import {
  type Treegrid,
  useTreegrid,
  useTreegridRow,
  useTreegridSortButton,
} from "@/hooks/use-treegrid.ts"

const invoices = [
  { id: "INV-2041", customer: "Harbour Print Co.", contact: "Sam Okafor", amount: 12_840.5 },
  { id: "INV-2042", customer: "Northside Logistics", contact: "Priya Nair", amount: 3_215 },
  { id: "INV-2043", customer: "Alder & Finch", contact: "Mia Chen", amount: 7_402.25 },
] as const

const aud = new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" })

type Invoice = (typeof invoices)[number]

function SortableHead({
  grid,
  sort,
  column,
  align,
  className,
  children,
}: {
  grid: Treegrid
  sort: SortState
  column: string
  align?: "end"
  className?: string
  children: React.ReactNode
}): React.ReactElement {
  const header = useSortHeader(sort, column)
  const sortButtonProps = useTreegridSortButton(grid)

  return (
    <TableHead {...header.headerProps} align={align} className={className}>
      <TableSortButton direction={header.direction} {...header.buttonProps} {...sortButtonProps}>
        {children}
      </TableSortButton>
    </TableHead>
  )
}

function InvoiceRow({
  grid,
  peekId,
  invoice,
}: {
  grid: Treegrid
  peekId: string
  invoice: Invoice
}): React.ReactElement {
  const row = useTreegridRow(grid, invoice.id)

  return (
    <TableRow {...row.rowProps} aria-controls={row.rowProps.peeked ? peekId : undefined}>
      <TableCell className="w-0 px-1 first:pl-2">
        <TableRowSelect label="Select" {...row.selectProps} />
      </TableCell>
      <TableHead>
        <TableRowLink href={`#${invoice.id}`}>{invoice.customer}</TableRowLink>
      </TableHead>
      <TableCell align="end" className="pr-3">
        {aud.format(invoice.amount)}
      </TableCell>
    </TableRow>
  )
}

function SortedRows({
  grid,
  peekId,
  sort,
}: {
  grid: Treegrid
  peekId: string
  sort: SortState
}): React.ReactElement {
  const current = useSortValue(sort)
  const sign = current?.direction === "ascending" ? 1 : -1
  const rows = [...invoices].sort((a, b) =>
    current?.column === "customer"
      ? sign * a.customer.localeCompare(b.customer)
      : sign * (a.amount - b.amount)
  )

  return (
    <>
      {rows.map((invoice) => (
        <InvoiceRow key={invoice.id} grid={grid} peekId={peekId} invoice={invoice} />
      ))}
    </>
  )
}

function PeekPreview({ peek, peekId }: { peek: Peek; peekId: string }): React.ReactElement | null {
  const peekValue = usePeekValue(peek)
  const peeked = invoices.find((invoice) => invoice.id === peekValue)

  return peeked === undefined ? null : (
    <aside
      id={peekId}
      aria-label="Peek"
      className="mt-3 rounded-lg border bg-card p-3 text-card-foreground text-sm"
    >
      {peeked.id} is billed to {peeked.contact} at {peeked.customer}.
    </aside>
  )
}

const invoiceIds = invoices.map((invoice) => invoice.id)

function SelectedCount({ selection }: { selection: Selection }): React.ReactElement {
  const selectedValues = useSelectedValues(selection)

  return (
    <p role="status" className="px-2 pt-1 text-muted-foreground text-xs">
      {selectedValues.length} selected
    </p>
  )
}

function SelectAll({ selection }: { selection: Selection }): React.ReactElement {
  const checkbox = useSelectionCheckbox(selection, invoiceIds)
  const { onKeyDown } = useSelectionClear({ onClear: selection.clear })

  return <TableSelectAll label="Select all" onKeyDown={onKeyDown} {...checkbox} />
}

export function UseTreegridInvoices(): React.ReactElement {
  const selection = useSelection()
  const peek = usePeek()
  const sort = useSort({ defaultSort: { column: "amount", direction: "descending" } })
  const grid = useTreegrid({ selection, peek, selectableValues: invoiceIds })
  const hintId = React.useId()
  const peekId = React.useId()

  return (
    <div className="w-full max-w-lg">
      <div className="overflow-hidden rounded-lg border bg-card text-card-foreground [--table-surface:var(--card)]">
        <Table {...grid.getTableProps()} aria-describedby={hintId}>
          <TableCaption className="sr-only">Invoices</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-0 px-1 first:pl-2">
                <SelectAll selection={selection} />
              </TableHead>
              <SortableHead grid={grid} sort={sort} column="customer">
                Customer
              </SortableHead>
              <SortableHead grid={grid} sort={sort} column="amount" align="end" className="pr-3">
                Amount
              </SortableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <SortedRows grid={grid} peekId={peekId} sort={sort} />
          </TableBody>
        </Table>
      </div>
      <PeekPreview peek={peek} peekId={peekId} />
      <p id={hintId} className="px-2 pt-3 text-muted-foreground text-xs">
        ↑ ↓ move between rows · ↑ from the first row moves to the headers · Space peeks · X selects
        · Esc closes peek, then clears the selection
      </p>
      <SelectedCount selection={selection} />
    </div>
  )
}
