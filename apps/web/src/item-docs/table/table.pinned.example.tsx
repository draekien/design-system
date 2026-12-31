import { ArrowRight01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  type Column,
  columnPinningFeature,
  columnSizingFeature,
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  type TablePinned,
  TableRow,
  TableRowAction,
  TableRowLink,
} from "@/components/table.tsx"

type Invoice = Readonly<{
  id: string
  customer: string
  issued: string
  due: string
}>

const invoices: ReadonlyArray<Invoice> = [
  {
    id: "INV-2041",
    customer: "Harbour Print Co.",
    issued: "2 Dec",
    due: "16 Dec",
  },
  {
    id: "INV-2042",
    customer: "Northside Logistics",
    issued: "9 Dec",
    due: "23 Dec",
  },
]

const features = tableFeatures({
  columnPinningFeature,
  columnSizingFeature,
})

const columnHelper = createColumnHelper<typeof features, Invoice>()

const columns = columnHelper.columns([
  columnHelper.accessor("customer", { header: "Customer", size: 96 }),
  columnHelper.accessor("issued", { header: "Issued", size: 112 }),
  columnHelper.accessor("due", { header: "Due", size: 112 }),
  columnHelper.display({
    id: "open",
    header: () => <span className="sr-only">Open</span>,
    size: 52,
  }),
])

const columnWidth: Readonly<Record<string, string>> = {
  customer: "min-w-24 max-w-24",
  issued: "min-w-28",
  due: "min-w-28",
  open: "w-13 min-w-13",
}

function pinnedAt(column: Column<typeof features, Invoice>): TablePinned | undefined {
  const side = column.getIsPinned()
  if (side === false) {
    return undefined
  }
  return { side, offset: side === "start" ? column.getStart(side) : column.getAfter(side) }
}

export function TablePinnedColumns(): React.ReactElement {
  const table = useTable({
    features,
    columns,
    data: invoices,
    getRowId: (invoice) => invoice.id,
    initialState: { columnPinning: { start: ["customer"], end: ["open"] } },
  })

  return (
    <div className="w-full max-w-md overflow-hidden rounded-lg border bg-card text-card-foreground [--table-surface:var(--card)]">
      <Table>
        <TableCaption className="sr-only">Invoices</TableCaption>
        <TableHeader>
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id}>
              {group.headers.map((header) => (
                <TableHead
                  key={header.id}
                  pinned={pinnedAt(header.column)}
                  className={columnWidth[header.column.id]}
                >
                  <table.FlexRender header={header} />
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow key={row.id}>
              {row.getAllCells().map((cell) => {
                const pinned = pinnedAt(cell.column)
                if (cell.column.id === "customer") {
                  return (
                    <TableHead key={cell.id} pinned={pinned} className={columnWidth.customer}>
                      <TableRowLink href={`#${row.id}`}>{row.original.customer}</TableRowLink>
                    </TableHead>
                  )
                }
                if (cell.column.id === "open") {
                  return (
                    <TableCell key={cell.id} pinned={pinned} className={columnWidth.open}>
                      <TableRowAction label="Open">
                        <HugeiconsIcon
                          icon={ArrowRight01Icon}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </TableRowAction>
                    </TableCell>
                  )
                }
                return (
                  <TableCell key={cell.id} pinned={pinned} className={columnWidth[cell.column.id]}>
                    {cell.getValue<string>()}
                  </TableCell>
                )
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
