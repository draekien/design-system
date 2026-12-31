import { Menu } from "@base-ui/react/menu"
import { MoreHorizontalIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import * as React from "react"
import { Figure } from "@/components/figure.tsx"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableRowAction,
  TableRowLink,
  TableSortButton,
} from "@/components/table.tsx"
import { type SortState, useSort, useSortHeader, useSortValue } from "@/hooks/use-sort.ts"
import {
  type Treegrid,
  useTreegrid,
  useTreegridRow,
  useTreegridSortButton,
} from "@/hooks/use-treegrid.ts"

const invoices = [
  { id: "INV-2041", customer: "Harbour Print Co.", amount: 12_840.5 },
  { id: "INV-2042", customer: "Northside Logistics", amount: 3_215 },
  { id: "INV-2043", customer: "Lumen Studio", amount: 8_400 },
] as const

const itemClass =
  "flex min-h-8 w-full cursor-default items-center rounded-sm px-2 text-left text-sm outline-hidden data-highlighted:bg-muted pointer-coarse:min-h-hit-coarse"

type Result = { kind: "pinned" | "unpinned" | "copied" | "copy-failed"; id: string }

function describe(result: Result): string {
  switch (result.kind) {
    case "pinned":
    case "unpinned":
      return `${result.id} ${result.kind}`
    case "copied":
      return `Link to ${result.id} copied`
    case "copy-failed":
      return `Couldn't copy the link to ${result.id}`
  }
}

type Invoice = (typeof invoices)[number]

function InvoiceRow({
  grid,
  invoice,
  isPinned,
  onPin,
  onCopy,
}: {
  grid: Treegrid
  invoice: Invoice
  isPinned: boolean
  onPin: (id: string) => void
  onCopy: (id: string) => void
}): React.ReactElement {
  const row = useTreegridRow(grid, invoice.id)

  return (
    <TableRow {...row.rowProps}>
      <TableHead>
        <TableRowLink href={`#${invoice.id}`}>{invoice.customer}</TableRowLink>
      </TableHead>
      <TableCell align="end">
        <Figure
          value={invoice.amount}
          format={{ style: "currency", currency: "AUD" }}
          locale="en-AU"
        />
      </TableCell>
      <TableCell className="w-0 px-1">
        <Menu.Root>
          <Menu.Trigger
            render={
              <TableRowAction label="Show actions">
                <HugeiconsIcon icon={MoreHorizontalIcon} />
              </TableRowAction>
            }
          />
          <Menu.Portal>
            <Menu.Positioner side="bottom" align="end" sideOffset={4} className="z-popover">
              <Menu.Popup className="flex w-44 flex-col gap-run rounded-lg border bg-background p-1 shadow-popover outline-hidden">
                <Menu.Item className={itemClass} onClick={() => onPin(invoice.id)}>
                  {isPinned ? "Unpin invoice" : "Pin invoice"}
                </Menu.Item>
                <Menu.Item className={itemClass} onClick={() => onCopy(invoice.id)}>
                  Copy link
                </Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </TableCell>
    </TableRow>
  )
}

function SortedRows({
  grid,
  sort,
  pinned,
  onPin,
  onCopy,
}: {
  grid: Treegrid
  sort: SortState
  pinned: ReadonlyArray<string>
  onPin: (id: string) => void
  onCopy: (id: string) => void
}): React.ReactElement {
  const sign = useSortValue(sort)?.direction === "ascending" ? 1 : -1
  const rows = [...invoices].sort((a, b) => sign * (a.amount - b.amount))

  return (
    <>
      {rows.map((invoice) => (
        <InvoiceRow
          key={invoice.id}
          grid={grid}
          invoice={invoice}
          isPinned={pinned.includes(invoice.id)}
          onPin={onPin}
          onCopy={onCopy}
        />
      ))}
    </>
  )
}

function AmountHead({ grid, sort }: { grid: Treegrid; sort: SortState }): React.ReactElement {
  const header = useSortHeader(sort, "amount")
  const sortButtonProps = useTreegridSortButton(grid)

  return (
    <TableHead {...header.headerProps} align="end">
      <TableSortButton direction={header.direction} {...header.buttonProps} {...sortButtonProps}>
        Amount
      </TableSortButton>
    </TableHead>
  )
}

export function TableRowActions(): React.ReactElement {
  const sort = useSort({ defaultSort: { column: "amount", direction: "descending" } })
  const grid = useTreegrid()
  const hintId = React.useId()
  const [result, setResult] = React.useState<Result | null>(null)
  const [pinned, setPinned] = React.useState<ReadonlyArray<string>>([])

  async function handleCopy(id: string) {
    try {
      await navigator.clipboard.writeText(new URL(`#${id}`, window.location.href).href)
      setResult({ kind: "copied", id })
    } catch {
      setResult({ kind: "copy-failed", id })
    }
  }

  function handlePin(id: string) {
    const isPinned = pinned.includes(id)
    setPinned(isPinned ? pinned.filter((other) => other !== id) : [...pinned, id])
    setResult({ kind: isPinned ? "unpinned" : "pinned", id })
  }

  return (
    <div className="w-full max-w-lg">
      <Table {...grid.getTableProps()} aria-describedby={hintId}>
        <TableCaption>Overdue invoices</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-full">Customer</TableHead>
            <AmountHead grid={grid} sort={sort} />
            <TableHead className="w-0 px-1">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <SortedRows
            grid={grid}
            sort={sort}
            pinned={pinned}
            onPin={handlePin}
            onCopy={handleCopy}
          />
        </TableBody>
      </Table>
      <p id={hintId} className="px-2 pt-3 text-muted-foreground text-xs pointer-coarse:hidden">
        ↑ ↓ move between rows · Tab moves to the row's actions
      </p>
      <p aria-live="polite" className="min-h-5 px-2 pt-1 text-sm">
        {result === null ? null : describe(result)}
      </p>
    </div>
  )
}
