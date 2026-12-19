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
  type TableSort,
} from "@/components/table.tsx"

const invoices = [
  { id: "INV-2041", customer: "Harbour Print Co.", amount: 12_840.5 },
  { id: "INV-2042", customer: "Northside Logistics", amount: 3_215 },
  { id: "INV-2043", customer: "Lumen Studio", amount: 8_400 },
] as const

const itemClass =
  "flex min-h-8 w-full cursor-default items-center rounded-sm px-2 text-left text-sm outline-hidden data-highlighted:bg-muted pointer-coarse:min-h-hit-coarse"

type Result = { kind: "reminded" | "copied" | "copy-failed"; id: string }

function describe(result: Result, reminders: number): string {
  switch (result.kind) {
    case "reminded":
      return `${reminders} ${reminders === 1 ? "reminder" : "reminders"} sent for ${result.id}`
    case "copied":
      return `Link to ${result.id} copied`
    case "copy-failed":
      return `Couldn't copy the link to ${result.id}`
  }
}

export function TableRowActions(): React.ReactElement {
  const [sort, setSort] = React.useState<TableSort>({ column: "amount", direction: "descending" })
  const hintId = React.useId()
  const [result, setResult] = React.useState<Result | null>(null)
  const [reminders, setReminders] = React.useState<Readonly<Record<string, number>>>({})

  async function copyLink(id: string) {
    try {
      await navigator.clipboard.writeText(new URL(`#${id}`, window.location.href).href)
      setResult({ kind: "copied", id })
    } catch {
      setResult({ kind: "copy-failed", id })
    }
  }

  function remind(id: string) {
    setReminders((previous) => ({ ...previous, [id]: (previous[id] ?? 0) + 1 }))
    setResult({ kind: "reminded", id })
  }
  const sign = sort.direction === "ascending" ? 1 : -1
  const rows = [...invoices].sort((a, b) => sign * (a.amount - b.amount))
  return (
    <div className="w-full max-w-lg">
      <Table sort={sort} onSortChange={setSort} aria-describedby={hintId}>
        <TableCaption>Overdue invoices</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-full">Customer</TableHead>
            <TableHead column="amount" align="end">
              Amount
            </TableHead>
            <TableHead className="w-0 px-1">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((invoice) => (
            <TableRow key={invoice.id} value={invoice.id}>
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
                      <TableRowAction label="More actions">
                        <HugeiconsIcon icon={MoreHorizontalIcon} />
                      </TableRowAction>
                    }
                  />
                  <Menu.Portal>
                    <Menu.Positioner side="bottom" align="end" sideOffset={4} className="z-popover">
                      <Menu.Popup className="flex w-44 flex-col gap-run rounded-lg border bg-background p-1 shadow-popover outline-hidden">
                        <Menu.Item className={itemClass} onClick={() => remind(invoice.id)}>
                          Send reminder
                        </Menu.Item>
                        <Menu.Item className={itemClass} onClick={() => copyLink(invoice.id)}>
                          Copy link
                        </Menu.Item>
                      </Menu.Popup>
                    </Menu.Positioner>
                  </Menu.Portal>
                </Menu.Root>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <p id={hintId} className="px-2 pt-3 text-muted-foreground text-xs pointer-coarse:hidden">
        ↑ ↓ move between rows · Tab moves to the row's actions
      </p>
      <p aria-live="polite" className="min-h-5 px-2 pt-1 text-sm">
        {result === null ? null : describe(result, reminders[result.id] ?? 0)}
      </p>
    </div>
  )
}
