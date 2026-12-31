import { ArrowRight01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { Button } from "@/components/button.tsx"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableCellDetail,
  TableHead,
  TableHeader,
  type TableProps,
  TableRow,
  TableRowAction,
  TableRowLink,
  TableRowSelect,
  TableSelectAll,
} from "@/components/table.tsx"
import { useSelection, useSelectionCheckbox, useSelectionClear } from "@/hooks/use-selection.ts"
import { type Treegrid, useTreegrid, useTreegridRow } from "@/hooks/use-treegrid.ts"
import { cn } from "@/lib/cn.ts"

const invoices = [
  { id: "INV-2041", customer: "Priya Shah", due: "16 Dec", amount: "$12,840.50" },
  { id: "INV-2042", customer: "Mira Okafor", due: "23 Dec", amount: "$3,215.00" },
  { id: "INV-2043", customer: "Alder & Finch", due: "30 Dec", amount: "$7,402.25" },
  { id: "INV-2044", customer: "Lumen Studio", due: "6 Jan", amount: "$980.00" },
] as const

export function Surface({
  layout,
  className,
  ref,
  children,
}: {
  layout?: TableProps["layout"]
  className?: string
  ref?: React.Ref<HTMLDivElement>
  children: React.ReactNode
}): React.ReactElement {
  return (
    <div
      ref={ref}
      className={cn(
        "w-full min-w-0",
        layout !== "content" &&
          "overflow-hidden rounded-lg border bg-card text-card-foreground [--table-surface:var(--card)]",
        className
      )}
    >
      {children}
    </div>
  )
}

export function InvoiceTable({
  layout,
  density,
  count = 2,
  amountAlign = "end",
  labelled = true,
}: {
  layout?: TableProps["layout"]
  density?: TableProps["density"]
  count?: number
  amountAlign?: "start" | "end"
  labelled?: boolean
}): React.ReactElement {
  return (
    <Surface layout={layout}>
      <Table layout={layout} density={density}>
        <TableCaption className="sr-only">Invoices</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Customer</TableHead>
            <TableHead>Due</TableHead>
            <TableHead align={amountAlign}>Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.slice(0, count).map((invoice) => (
            <TableRow key={invoice.id}>
              <TableHead>{invoice.customer}</TableHead>
              <TableCell label={labelled ? "Due" : undefined}>{invoice.due}</TableCell>
              <TableCell label={labelled ? "Amount" : undefined} align={amountAlign}>
                {invoice.amount}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Surface>
  )
}

export function HiddenColumnTable({ detail }: { detail: boolean }): React.ReactElement {
  return (
    <Surface>
      <Table>
        <TableCaption className="sr-only">Invoices</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Customer</TableHead>
            <TableHead narrow="hide">Due</TableHead>
            <TableHead align="end">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.slice(0, 2).map((invoice) => (
            <TableRow key={invoice.id}>
              <TableHead>
                {invoice.customer}
                {detail ? <TableCellDetail>Due {invoice.due}</TableCellDetail> : null}
              </TableHead>
              <TableCell narrow="hide">{invoice.due}</TableCell>
              <TableCell align="end">{invoice.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Surface>
  )
}

function scrollToEnd(surface: HTMLDivElement | null): void {
  const container = surface?.querySelector("[data-slot=table-container]")
  if (container != null) {
    container.scrollLeft = container.scrollWidth
  }
}

export function ScrolledTable({ pinned }: { pinned: boolean }): React.ReactElement {
  const start = pinned ? ({ side: "start", offset: 0 } as const) : undefined
  const end = pinned ? ({ side: "end", offset: 0 } as const) : undefined
  return (
    <Surface ref={scrollToEnd}>
      <Table>
        <TableCaption className="sr-only">Invoices</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead pinned={start}>Customer</TableHead>
            <TableHead className="min-w-40">Invoice</TableHead>
            <TableHead className="min-w-40">Issued</TableHead>
            <TableHead className="min-w-32">Due</TableHead>
            <TableHead pinned={end} className="w-0 px-1">
              <span className="sr-only">Open</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.slice(0, 2).map((invoice) => (
            <TableRow key={invoice.id}>
              <TableHead pinned={start}>{invoice.customer}</TableHead>
              <TableCell>{invoice.id}</TableCell>
              <TableCell>2 Dec</TableCell>
              <TableCell>{invoice.due}</TableCell>
              <TableCell pinned={end} className="w-0 px-1">
                <TableRowAction label="Open" className="opacity-100">
                  <HugeiconsIcon icon={ArrowRight01Icon} aria-hidden="true" />
                </TableRowAction>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Surface>
  )
}

export function OverPinnedTable(): React.ReactElement {
  return (
    <Surface className="max-w-64">
      <Table>
        <TableCaption className="sr-only">Invoices</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead pinned={{ side: "start", offset: 0 }} className="min-w-28">
              Customer
            </TableHead>
            <TableHead pinned={{ side: "start", offset: 112 }} className="min-w-28">
              Invoice
            </TableHead>
            <TableHead className="min-w-24">Due</TableHead>
            <TableHead align="end">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.slice(0, 2).map((invoice) => (
            <TableRow key={invoice.id}>
              <TableHead pinned={{ side: "start", offset: 0 }}>{invoice.customer}</TableHead>
              <TableCell pinned={{ side: "start", offset: 112 }}>{invoice.id}</TableCell>
              <TableCell>{invoice.due}</TableCell>
              <TableCell align="end">{invoice.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Surface>
  )
}

function SelectableRow({
  grid,
  invoice,
}: {
  grid: Treegrid
  invoice: (typeof invoices)[number]
}): React.ReactElement {
  const row = useTreegridRow(grid, invoice.id)
  return (
    <TableRow {...row.rowProps}>
      <TableCell className="w-0 px-1 first:pl-2">
        <TableRowSelect label="Select" {...row.selectProps} />
      </TableCell>
      <TableHead>
        <TableRowLink href={`#${invoice.id}`}>{invoice.customer}</TableRowLink>
      </TableHead>
      <TableCell label="Amount" align="end">
        {invoice.amount}
      </TableCell>
    </TableRow>
  )
}

const selectableIds = invoices.slice(0, 3).map((invoice) => invoice.id)

export function SelectableTable({
  selectAll = true,
  layout,
  outside = false,
}: {
  selectAll?: boolean
  layout?: TableProps["layout"]
  outside?: boolean
}): React.ReactElement {
  const selection = useSelection({ defaultSelectedValues: ["INV-2042"] })
  const grid = useTreegrid({ selection, selectableValues: selectableIds })
  const checkbox = useSelectionCheckbox(selection, selectableIds)
  const { onKeyDown } = useSelectionClear({ onClear: selection.clear })

  const table = (
    <Surface layout={layout}>
      <Table layout={layout} {...grid.getTableProps()}>
        <TableCaption className="sr-only">Invoices</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-0 px-1 first:pl-2">
              {selectAll ? (
                <TableSelectAll label="Select all" onKeyDown={onKeyDown} {...checkbox} />
              ) : (
                <span className="sr-only">Select</span>
              )}
            </TableHead>
            <TableHead>Customer</TableHead>
            <TableHead align="end">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.slice(0, 3).map((invoice) => (
            <SelectableRow key={invoice.id} grid={grid} invoice={invoice} />
          ))}
        </TableBody>
      </Table>
    </Surface>
  )
  return outside ? (
    <div className="flex w-full min-w-0 flex-col items-start gap-related">
      <Button variant="outline" onClick={() => selection.toggle(selectableIds)}>
        Select all
      </Button>
      {table}
    </div>
  ) : (
    table
  )
}

export function FieldTable(): React.ReactElement {
  return (
    <Surface>
      <Table>
        <TableCaption className="sr-only">INV-2041</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Field</TableHead>
            <TableHead>Value</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {[
            ["Customer", "Priya Shah"],
            ["Due", "16 Dec"],
            ["Amount", "$12,840.50"],
          ].map(([field, value]) => (
            <TableRow key={field}>
              <TableHead>{field}</TableHead>
              <TableCell>{value}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Surface>
  )
}

export function MixedHeights(): React.ReactElement {
  return (
    <Surface>
      <Table density="compact">
        <TableCaption className="sr-only">Invoices</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Customer</TableHead>
            <TableHead align="end">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((invoice, index) => (
            <TableRow key={invoice.id} className={index === 1 ? "h-row-spacious" : undefined}>
              <TableHead>{invoice.customer}</TableHead>
              <TableCell align="end">{invoice.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Surface>
  )
}
