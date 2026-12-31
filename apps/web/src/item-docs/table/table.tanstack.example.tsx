import {
  createColumnHelper,
  createExpandedRowModel,
  createSortedRowModel,
  type Row,
  type RowSelectionState,
  rowExpandingFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_text,
  type Table as TanstackTable,
  tableFeatures,
  useTable,
} from "@tanstack/react-table"
import * as React from "react"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableRowExpand,
  TableRowLink,
  TableRowSelect,
  TableSelectAll,
  TableSortButton,
  type TableSortDirection,
} from "@/components/table.tsx"
import { useSelectionCheckbox, useSelectionClear } from "@/hooks/use-selection.ts"
import {
  type Treegrid,
  type TreegridExpansion,
  type TreegridSelection,
  useTreegrid,
  useTreegridRow,
  useTreegridSortButton,
} from "@/hooks/use-treegrid.ts"
import { cn } from "@/lib/cn.ts"

type Invoice = Readonly<{
  id: string
  customer: string
  amount: number
  issued?: string
  due?: string
  lines?: ReadonlyArray<Invoice>
}>

const invoices: ReadonlyArray<Invoice> = [
  {
    id: "INV-2041",
    customer: "Harbour Print Co.",
    amount: 12_840.5,
    issued: "2 December 2026",
    due: "16 December 2026",
    lines: [
      { id: "INV-2041-1", customer: "Brand workshop", amount: 9_240.5 },
      { id: "INV-2041-2", customer: "Logo refinements", amount: 3_600 },
    ],
  },
  {
    id: "INV-2042",
    customer: "Northside Logistics",
    amount: 3_215,
    issued: "9 December 2026",
    due: "23 December 2026",
  },
  {
    id: "INV-2043",
    customer: "Alder & Finch",
    amount: 7_402.25,
    issued: "14 December 2026",
    due: "13 January 2027",
    lines: [{ id: "INV-2043-1", customer: "Annual retainer", amount: 7_402.25 }],
  },
]

const features = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  rowSelectionFeature,
  rowExpandingFeature,
  expandedRowModel: createExpandedRowModel(),
})

const columnHelper = createColumnHelper<typeof features, Invoice>()

const columns = columnHelper.columns([
  columnHelper.accessor("customer", { header: "Customer", sortFn: sortFn_text }),
  columnHelper.accessor("issued", { header: "Issued", enableSorting: false }),
  columnHelper.accessor("due", { header: "Due", enableSorting: false }),
  columnHelper.accessor("amount", { header: "Amount" }),
])

const directions: Readonly<Record<string, TableSortDirection>> = {
  asc: "ascending",
  desc: "descending",
}

const aud = new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" })

type InvoiceTable = TanstackTable<typeof features, Invoice>
type InvoiceRowModel = Row<typeof features, Invoice>

function createSelection(table: InvoiceTable): TreegridSelection {
  const atom = table.atoms.rowSelection
  let cached: { state: RowSelectionState; values: ReadonlyArray<string> } | null = null

  return {
    subscribe: atom.subscribe,
    getSelectedValues: () => {
      const state = atom.get()
      if (cached?.state !== state) {
        cached = { state, values: Object.keys(state) }
      }
      return cached.values
    },
    isSelected: (value) => atom.get()[value] === true,
    toggle: (values) => {
      const state = atom.get()
      const isAllSelected = values.every((value) => state[value] === true)
      for (const value of values) {
        if (isAllSelected || state[value] !== true) {
          table.getRow(value).toggleSelected(!isAllSelected, { selectChildren: false })
        }
      }
    },
    clear: () => table.resetRowSelection(true),
  }
}

function createExpansion(table: InvoiceTable): TreegridExpansion {
  const atom = table.atoms.expanded

  return {
    subscribe: atom.subscribe,
    isExpanded: (value) => {
      const expanded = atom.get()
      return expanded === true || expanded[value] === true
    },
    setExpanded: (value, expanded) => table.getRow(value).toggleExpanded(expanded),
  }
}

function SortHead({
  grid,
  direction,
  align,
  className,
  onSort,
  children,
}: {
  grid: Treegrid
  direction: TableSortDirection | undefined
  align?: "end"
  className?: string
  onSort: ((event: unknown) => void) | undefined
  children: React.ReactNode
}): React.ReactElement {
  const sortButtonProps = useTreegridSortButton(grid)

  return (
    <TableHead aria-sort={direction} align={align} className={className}>
      {onSort === undefined ? (
        children
      ) : (
        <TableSortButton direction={direction} onClick={onSort} {...sortButtonProps}>
          {children}
        </TableSortButton>
      )}
    </TableHead>
  )
}

function ValueCells({
  row,
  className,
}: {
  row: InvoiceRowModel
  className?: string
}): React.ReactElement {
  return (
    <>
      <TableHead className={className}>
        {row.depth === 0 ? (
          <TableRowLink href={`#${row.id}`}>{row.original.customer}</TableRowLink>
        ) : (
          row.original.customer
        )}
      </TableHead>
      <TableCell className={className}>{row.original.issued}</TableCell>
      <TableCell className={className}>{row.original.due}</TableCell>
      <TableCell align="end" className={cn("pr-3", className)}>
        {aud.format(row.original.amount)}
      </TableCell>
    </>
  )
}

function ParentRow({ grid, row }: { grid: Treegrid; row: InvoiceRowModel }): React.ReactElement {
  const state = useTreegridRow(grid, row.id, { expandable: row.getCanExpand() })

  return (
    <TableRow {...state.rowProps} level={row.depth + 1}>
      <TableCell className="w-0 px-1 first:pl-2">
        <TableRowSelect label="Select" {...state.selectProps} />
      </TableCell>
      <TableCell className="w-0 px-1">
        {row.getCanExpand() ? <TableRowExpand {...state.expandProps} /> : null}
      </TableCell>
      <ValueCells row={row} />
    </TableRow>
  )
}

function ChildRow({ grid, row }: { grid: Treegrid; row: InvoiceRowModel }): React.ReactElement {
  const state = useTreegridRow(grid, row.id, { selectable: false })

  return (
    <TableRow
      {...state.rowProps}
      level={row.depth + 1}
      className="h-row-compact pointer-coarse:h-row"
    >
      <TableCell className="w-0 px-1 first:pl-2" />
      <TableCell className="w-0 px-1" />
      <ValueCells row={row} className="text-muted-foreground" />
    </TableRow>
  )
}

const invoiceIds = invoices.map((invoice) => invoice.id)

function SelectAll({ selection }: { selection: TreegridSelection }): React.ReactElement {
  const checkbox = useSelectionCheckbox(selection, invoiceIds)
  const { onKeyDown } = useSelectionClear({ onClear: selection.clear })

  return <TableSelectAll label="Select all" onKeyDown={onKeyDown} {...checkbox} />
}

export function TableTanstack(): React.ReactElement {
  const table = useTable(
    {
      features,
      columns,
      data: invoices,
      getRowId: (invoice) => invoice.id,
      getSubRows: (invoice) => invoice.lines,
      enableRowSelection: (row) => row.depth === 0,
      enableSortingRemoval: false,
      initialState: { sorting: [{ id: "amount", desc: true }] },
    },
    (state) => ({ sorting: state.sorting, expanded: state.expanded })
  )
  const selection = React.useMemo(() => createSelection(table), [table])
  const expansion = React.useMemo(() => createExpansion(table), [table])
  const grid = useTreegrid({ selection, expansion, selectableValues: invoiceIds })

  return (
    <div className="w-full max-w-lg overflow-hidden rounded-lg border bg-card text-card-foreground [--table-surface:var(--card)]">
      <Table {...grid.getTableProps()}>
        <TableCaption className="sr-only">Invoices</TableCaption>
        <TableHeader>
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id}>
              <TableHead className="w-0 px-1 first:pl-2">
                <SelectAll selection={selection} />
              </TableHead>
              <TableHead className="w-0 px-1">
                <span className="sr-only">Expand</span>
              </TableHead>
              {group.headers.map((header) => {
                const isAmount = header.column.id === "amount"
                return (
                  <SortHead
                    key={header.id}
                    grid={grid}
                    direction={directions[String(header.column.getIsSorted())]}
                    align={isAmount ? "end" : undefined}
                    className={isAmount ? "pr-3" : undefined}
                    onSort={
                      header.column.getCanSort()
                        ? header.column.getToggleSortingHandler()
                        : undefined
                    }
                  >
                    <table.FlexRender header={header} />
                  </SortHead>
                )
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table
            .getRowModel()
            .rows.map((row) =>
              row.depth === 0 ? (
                <ParentRow key={row.id} grid={grid} row={row} />
              ) : (
                <ChildRow key={row.id} grid={grid} row={row} />
              )
            )}
        </TableBody>
      </Table>
    </div>
  )
}
