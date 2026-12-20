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
  TableSortButton,
  type TableSortDirection,
} from "@/components/table.tsx"
import {
  type Treegrid,
  type TreegridExpansion,
  type TreegridSelection,
  useTreegrid,
  useTreegridRow,
  useTreegridSortButton,
} from "@/hooks/use-treegrid.ts"

type Invoice = Readonly<{
  id: string
  customer: string
  amount: number
  lines?: ReadonlyArray<Invoice>
}>

const invoices: ReadonlyArray<Invoice> = [
  {
    id: "INV-2041",
    customer: "Harbour Print Co.",
    amount: 12_840.5,
    lines: [
      { id: "INV-2041-1", customer: "Brand workshop", amount: 9_240.5 },
      { id: "INV-2041-2", customer: "Logo refinements", amount: 3_600 },
    ],
  },
  { id: "INV-2042", customer: "Northside Logistics", amount: 3_215 },
  {
    id: "INV-2043",
    customer: "Alder & Finch",
    amount: 7_402.25,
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
      <TableSortButton direction={direction} onClick={onSort} {...sortButtonProps}>
        {children}
      </TableSortButton>
    </TableHead>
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
      <TableHead>
        <TableRowLink href={`#${row.id}`}>{row.original.customer}</TableRowLink>
      </TableHead>
      <TableCell align="end" className="pr-3">
        {aud.format(row.original.amount)}
      </TableCell>
    </TableRow>
  )
}

function ChildRow({ grid, row }: { grid: Treegrid; row: InvoiceRowModel }): React.ReactElement {
  const state = useTreegridRow(grid, row.id, { selectable: false })

  return (
    <TableRow {...state.rowProps} level={row.depth + 1} className="h-9">
      <TableCell className="w-0 px-1 first:pl-2" />
      <TableCell className="w-0 px-1" />
      <TableHead className="text-muted-foreground">{row.original.customer}</TableHead>
      <TableCell align="end" className="pr-3 text-muted-foreground">
        {aud.format(row.original.amount)}
      </TableCell>
    </TableRow>
  )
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
  const grid = useTreegrid({ selection, expansion })

  return (
    <div className="w-full max-w-lg overflow-hidden rounded-lg border bg-card text-card-foreground">
      <Table {...grid.getTableProps()}>
        <TableCaption className="sr-only">Invoices</TableCaption>
        <TableHeader>
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id}>
              <TableHead className="w-0 px-1 first:pl-2">
                <span className="sr-only">Selected</span>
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
                    onSort={header.column.getToggleSortingHandler()}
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
