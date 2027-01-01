import * as React from "react"
import { CardDescription, CardName, CardSubject } from "@/components/card.tsx"
import { InlineItem, InlineItemLabel, InlineItemMedia } from "@/components/inline-item.tsx"
import { Kbd, KbdArrowDown, KbdArrowLeft, KbdArrowRight, KbdArrowUp } from "@/components/kbd.tsx"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableCellDetail,
  TableGroupRow,
  TableHead,
  TableHeader,
  TableRow,
  TableRowExpand,
  TableRowLink,
  TableRowSelect,
  TableSelectAll,
  TableSortButton,
} from "@/components/table.tsx"
import { useExpansion } from "@/hooks/use-expansion.ts"
import {
  type Selection,
  useSelection,
  useSelectionCheckbox,
  useSelectionClear,
} from "@/hooks/use-selection.ts"
import { type SortState, useSort, useSortHeader, useSortValue } from "@/hooks/use-sort.ts"
import {
  type Treegrid,
  useTreegrid,
  useTreegridGroupRow,
  useTreegridRow,
  useTreegridSortButton,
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
    invoices: [
      {
        id: "INV-2041",
        customer: "Harbour Print Co.",
        contact: "Sam Okafor",
        amount: 12_840.5,
        due: "29 Oct",
      },
      {
        id: "INV-2044",
        customer: "Alder & Finch",
        contact: "Priya Nair",
        amount: 2_150,
        due: "3 Nov",
      },
    ],
  },
  {
    status: "Draft",
    fill: "none",
    invoices: [
      {
        id: "INV-2043",
        customer: "Lumen Studio",
        contact: "Mia Chen",
        amount: 8_400,
        due: "8 Oct",
      },
    ],
  },
] as const

const aud = new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" })

const controlCell = "w-0 px-1 first:pl-2"

type Group = (typeof groups)[number]
type Invoice = Group["invoices"][number]

function SortableHead({
  grid,
  sort,
  column,
  align,
  children,
}: {
  grid: Treegrid
  sort: SortState
  column: string
  align?: "end"
  children: React.ReactNode
}): React.ReactElement {
  const header = useSortHeader(sort, column)
  const sortButtonProps = useTreegridSortButton(grid)

  return (
    <TableHead {...header.headerProps} align={align}>
      <TableSortButton direction={header.direction} {...header.buttonProps} {...sortButtonProps}>
        {children}
      </TableSortButton>
    </TableHead>
  )
}

function InvoiceRow({ grid, invoice }: { grid: Treegrid; invoice: Invoice }): React.ReactElement {
  const row = useTreegridRow(grid, invoice.id)

  return (
    <TableRow {...row.rowProps} level={2}>
      <TableCell className={controlCell}>
        <TableRowSelect label="Select" {...row.selectProps} />
      </TableCell>
      <TableCell className={controlCell} />
      <TableHead>
        <TableRowLink href={`#${invoice.id}`}>
          <PreviewCard>
            <PreviewCardTrigger className="justify-start">
              <span className="truncate">{invoice.customer}</span>
            </PreviewCardTrigger>
            <PreviewCardContent>
              <CardSubject>
                <CardName>{invoice.contact}</CardName>
                <CardDescription>Billing contact, {invoice.customer}</CardDescription>
              </CardSubject>
            </PreviewCardContent>
          </PreviewCard>
        </TableRowLink>
        <TableCellDetail>Due {invoice.due}</TableCellDetail>
      </TableHead>
      <TableCell align="end">{aud.format(invoice.amount)}</TableCell>
      <TableCell narrow="hide" className="pr-3">
        {invoice.due}
      </TableCell>
    </TableRow>
  )
}

function GroupRows({
  grid,
  sort,
  group,
}: {
  grid: Treegrid
  sort: SortState
  group: Group
}): React.ReactElement {
  const current = useSortValue(sort)
  const sign = current?.direction === "ascending" ? 1 : -1
  const invoices = [...group.invoices].sort((a, b) =>
    current?.column === "customer"
      ? sign * a.customer.localeCompare(b.customer)
      : sign * (a.amount - b.amount)
  )
  const values = invoices.map((invoice) => invoice.id)
  const row = useTreegridGroupRow(grid, group.status, values)

  return (
    <>
      <TableGroupRow {...row.rowProps}>
        <TableCell className={controlCell}>
          <TableRowSelect label="Select group" {...row.selectProps} />
        </TableCell>
        <TableCell className={controlCell}>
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
            <InlineItemLabel>
              {group.status} · {invoices.length}
            </InlineItemLabel>
          </InlineItem>
        </TableHead>
        <TableCell align="end">
          {aud.format(invoices.reduce((sum, invoice) => sum + invoice.amount, 0))}
        </TableCell>
        <TableCell narrow="hide" className="pr-3" />
      </TableGroupRow>
      {row.rowProps.expanded
        ? invoices.map((invoice) => <InvoiceRow key={invoice.id} grid={grid} invoice={invoice} />)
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

export function TableInvoices(): React.ReactElement {
  const hintId = React.useId()
  const selection = useSelection()
  const expansion = useExpansion({ defaultExpandedValues: ["Sent", "Draft"] })
  const sort = useSort({ defaultSort: { column: "amount", direction: "descending" } })
  const grid = useTreegrid({ selection, expansion, selectableValues: invoiceIds })

  return (
    <div className="w-full overflow-hidden rounded-lg border bg-card text-card-foreground">
      <Table {...grid.getTableProps()} aria-describedby={hintId}>
        <TableCaption className="sr-only">Invoices by status</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className={controlCell}>
              <SelectAll selection={selection} />
            </TableHead>
            <TableHead className={controlCell}>
              <span className="sr-only">Group</span>
            </TableHead>
            <SortableHead grid={grid} sort={sort} column="customer">
              Customer
            </SortableHead>
            <SortableHead grid={grid} sort={sort} column="amount" align="end">
              Amount
            </SortableHead>
            <TableHead narrow="hide" className="pr-3">
              Due
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {groups.map((group) => (
            <GroupRows key={group.status} grid={grid} sort={sort} group={group} />
          ))}
        </TableBody>
      </Table>
      <p id={hintId} className="px-3 py-2 text-muted-foreground text-xs">
        <Kbd label="Up arrow">
          <KbdArrowUp />
        </Kbd>{" "}
        <Kbd label="Down arrow">
          <KbdArrowDown />
        </Kbd>{" "}
        move between rows ·{" "}
        <Kbd label="Right arrow">
          <KbdArrowRight />
        </Kbd>{" "}
        <Kbd label="Left arrow">
          <KbdArrowLeft />
        </Kbd>{" "}
        expand and collapse · <Kbd>X</Kbd> selects the focused row
      </p>
    </div>
  )
}
