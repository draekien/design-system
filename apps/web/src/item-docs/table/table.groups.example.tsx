import type * as React from "react"
import { InlineItem, InlineItemLabel, InlineItemMedia } from "@/components/inline-item.tsx"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableGroupRow,
  TableHead,
  TableHeader,
  TableRow,
  TableRowExpand,
  TableRowLink,
  TableRowSelect,
  TableSelectAll,
} from "@/components/table.tsx"
import { useExpansion } from "@/hooks/use-expansion.ts"
import {
  type Selection,
  useSelection,
  useSelectionCheckbox,
  useSelectionClear,
} from "@/hooks/use-selection.ts"
import {
  type Treegrid,
  useTreegrid,
  useTreegridGroupRow,
  useTreegridRow,
} from "@/hooks/use-treegrid.ts"
import { cn } from "@/lib/cn.ts"

const dotFill = {
  none: "border-dashed text-muted-foreground",
  half: "bg-[linear-gradient(90deg,currentColor_50%,transparent_50%)]",
  full: "bg-current",
} as const

const groups = [
  {
    status: "Sent",
    fill: "half",
    total: "$16,055.50",
    invoices: [
      { id: "INV-2041", customer: "Harbour Print Co.", amount: "$12,840.50" },
      { id: "INV-2042", customer: "Northside Logistics", amount: "$3,215.00" },
    ],
  },
  {
    status: "Paid",
    fill: "full",
    total: "$7,402.25",
    invoices: [{ id: "INV-2043", customer: "Alder & Finch", amount: "$7,402.25" }],
  },
] as const

type Group = (typeof groups)[number]

function InvoiceRow({
  grid,
  invoice,
}: {
  grid: Treegrid
  invoice: Group["invoices"][number]
}): React.ReactElement {
  const row = useTreegridRow(grid, invoice.id)

  return (
    <TableRow {...row.rowProps} level={2}>
      <TableCell className="w-0 px-1 first:pl-2">
        <TableRowSelect label="Select" {...row.selectProps} />
      </TableCell>
      <TableCell className="w-0 px-1" />
      <TableHead>
        <TableRowLink href={`#${invoice.id}`}>{invoice.customer}</TableRowLink>
      </TableHead>
      <TableCell align="end" className="pr-3">
        {invoice.amount}
      </TableCell>
    </TableRow>
  )
}

function GroupRows({ grid, group }: { grid: Treegrid; group: Group }): React.ReactElement {
  const values = group.invoices.map((invoice) => invoice.id)
  const row = useTreegridGroupRow(grid, group.status, values)

  return (
    <>
      <TableGroupRow {...row.rowProps}>
        <TableCell className="w-0 px-1 first:pl-2">
          <TableRowSelect label="Select group" {...row.selectProps} />
        </TableCell>
        <TableCell className="w-0 px-1">
          <TableRowExpand {...row.expandProps} />
        </TableCell>
        <TableHead className="font-medium">
          <InlineItem>
            <InlineItemMedia className="size-2.5 text-current">
              <span
                className={cn(
                  "size-2.5 rounded-full border-(length:--status-media-ring) border-current",
                  dotFill[group.fill]
                )}
              />
            </InlineItemMedia>
            <InlineItemLabel>{group.status}</InlineItemLabel>
          </InlineItem>
        </TableHead>
        <TableCell align="end" className="pr-3">
          {group.total}
        </TableCell>
      </TableGroupRow>
      {row.rowProps.expanded
        ? group.invoices.map((invoice) => (
            <InvoiceRow key={invoice.id} grid={grid} invoice={invoice} />
          ))
        : null}
    </>
  )
}

const invoiceIds = groups.flatMap((group) => group.invoices.map((invoice) => invoice.id))

function SelectAll({ selection }: { selection: Selection }): React.ReactElement {
  const checkbox = useSelectionCheckbox(selection, invoiceIds)
  const { onKeyDown } = useSelectionClear({ onClear: selection.clear })

  return <TableSelectAll label="Select all" onKeyDown={onKeyDown} {...checkbox} />
}

export function TableGroups(): React.ReactElement {
  const selection = useSelection({ defaultSelectedValues: ["INV-2042"] })
  const expansion = useExpansion({ defaultExpandedValues: ["Sent", "Paid"] })
  const grid = useTreegrid({ selection, expansion, selectableValues: invoiceIds })

  return (
    <div className="w-full max-w-lg overflow-hidden rounded-lg border bg-card text-card-foreground [--table-surface:var(--card)]">
      <Table {...grid.getTableProps()}>
        <TableCaption className="sr-only">Invoices by status</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-0 px-1 first:pl-2">
              <SelectAll selection={selection} />
            </TableHead>
            <TableHead className="w-0 px-1">
              <span className="sr-only">Group</span>
            </TableHead>
            <TableHead>Customer</TableHead>
            <TableHead align="end" className="pr-3">
              Amount
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {groups.map((group) => (
            <GroupRows key={group.status} grid={grid} group={group} />
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
