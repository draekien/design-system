import * as React from "react"
import { Button } from "@/components/button.tsx"
import {
  Table,
  TableBody,
  TableCaption,
  TableHead,
  TableHeader,
  TableRow,
  TableRowMessage,
} from "@/components/table.tsx"

function MessageTable({
  caption,
  children,
}: {
  caption: string
  children: React.ReactNode
}): React.ReactElement {
  return (
    <div className="overflow-hidden rounded-lg border bg-card text-card-foreground [--table-surface:var(--card)]">
      <Table>
        <TableCaption className="px-2 pt-2">{caption}</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Customer</TableHead>
            <TableHead align="end">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRowMessage colSpan={2}>{children}</TableRowMessage>
        </TableBody>
      </Table>
    </div>
  )
}

export function TableEmpty(): React.ReactElement {
  const [hasRetried, setHasRetried] = React.useState(false)

  return (
    <div className="flex w-full max-w-lg flex-col gap-section">
      <MessageTable caption="Drafts">No drafts are waiting to be sent.</MessageTable>
      <MessageTable caption="Overdue">
        <div role="alert" className="flex flex-col items-start gap-related">
          <p>
            {hasRetried
              ? "The invoices still could not load. Try again in a few minutes."
              : "The invoices could not load. Check your connection, then retry."}
          </p>
          <Button variant="outline" onClick={() => setHasRetried(true)}>
            Retry
          </Button>
        </div>
      </MessageTable>
    </div>
  )
}
