import type * as React from "react"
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
} from "@/components/table.tsx"
import { useExpansion } from "@/hooks/use-expansion.ts"
import { type Treegrid, useTreegrid, useTreegridRow } from "@/hooks/use-treegrid.ts"

const invoices = [
  {
    id: "INV-2041",
    customer: "Harbour Print Co.",
    amount: "$3,600.00",
    lines: [
      { id: "LN-1", description: "Brand workshop", amount: "$1,800.00" },
      { id: "LN-2", description: "Logo refinements", amount: "$1,800.00" },
    ],
  },
  { id: "INV-2042", customer: "Northside Logistics", amount: "$3,215.00", lines: [] },
] as const

type Invoice = (typeof invoices)[number]

function InvoiceRows({ grid, invoice }: { grid: Treegrid; invoice: Invoice }): React.ReactElement {
  const row = useTreegridRow(grid, invoice.id, { expandable: invoice.lines.length > 0 })

  return (
    <>
      <TableRow {...row.rowProps}>
        <TableCell className="w-0 px-1 first:pl-2">
          {invoice.lines.length > 0 ? <TableRowExpand {...row.expandProps} /> : null}
        </TableCell>
        <TableHead>
          <TableRowLink href={`#${invoice.id}`}>{invoice.customer}</TableRowLink>
        </TableHead>
        <TableCell align="end">{invoice.lines.length}</TableCell>
        <TableCell align="end" className="pr-3">
          {invoice.amount}
        </TableCell>
      </TableRow>
      {row.rowProps.expanded
        ? invoice.lines.map((line) => <LineRow key={line.id} grid={grid} line={line} />)
        : null}
    </>
  )
}

function LineRow({
  grid,
  line,
}: {
  grid: Treegrid
  line: Invoice["lines"][number]
}): React.ReactElement {
  const row = useTreegridRow(grid, line.id, { selectable: false })

  return (
    <TableRow {...row.rowProps} level={2} className="h-row-compact pointer-coarse:h-row">
      <TableCell className="w-0 px-1 first:pl-2" />
      <TableHead className="text-muted-foreground">{line.description}</TableHead>
      <TableCell />
      <TableCell align="end" className="pr-3 text-muted-foreground">
        {line.amount}
      </TableCell>
    </TableRow>
  )
}

export function TableChildRows(): React.ReactElement {
  const expansion = useExpansion({ defaultExpandedValues: ["INV-2041"] })
  const grid = useTreegrid({ expansion })

  return (
    <div className="w-full max-w-lg overflow-hidden rounded-lg border bg-card text-card-foreground [--table-surface:var(--card)]">
      <Table {...grid.getTableProps()}>
        <TableCaption className="sr-only">Invoices</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-0 px-1 first:pl-2">
              <span className="sr-only">Expand</span>
            </TableHead>
            <TableHead>Customer</TableHead>
            <TableHead align="end">Lines</TableHead>
            <TableHead align="end" className="pr-3">
              Amount
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((invoice) => (
            <InvoiceRows key={invoice.id} grid={grid} invoice={invoice} />
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
