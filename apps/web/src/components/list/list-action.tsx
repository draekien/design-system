import { MailSend01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import * as React from "react"
import { Figure } from "@/components/figure.tsx"
import {
  List,
  ListRow,
  ListRowAction,
  ListRowFact,
  ListRowId,
  ListRowLink,
  ListRowName,
  ListRowPeek,
  ListRowSubject,
} from "@/components/list.tsx"
import { type ListInstance, useList, useListRow } from "@/hooks/use-list.ts"
import { usePeek } from "@/hooks/use-peek.ts"

const invoices = [
  { id: "INV-2041", name: "Harbour Print Co.", total: 12_840.5 },
  { id: "INV-2042", name: "Northside Logistics", total: 3_215 },
  { id: "INV-2043", name: "Lumen Studio", total: 8_400 },
] as const

export function ListAction(): React.ReactElement {
  const peek = usePeek()
  const list = useList({ peek })
  const hintId = React.useId()
  const [sent, setSent] = React.useState<{ id: string; count: number } | null>(null)

  function handleSend(id: string) {
    setSent((previous) => ({ id, count: previous?.id === id ? previous.count + 1 : 1 }))
  }
  return (
    <div className="w-full">
      <List aria-label="Overdue invoices" aria-describedby={hintId} {...list.getListProps()}>
        {invoices.map((invoice) => (
          <InvoiceRow key={invoice.id} list={list} invoice={invoice} onSend={handleSend} />
        ))}
      </List>
      <p id={hintId} className="px-2 pt-3 text-muted-foreground text-xs pointer-coarse:hidden">
        ↑ ↓ move between rows · Tab moves to the row's action
      </p>
      <p aria-live="polite" className="min-h-5 px-2 pt-1 text-sm">
        {sent === null
          ? null
          : `${sent.count} ${sent.count === 1 ? "reminder" : "reminders"} sent for ${sent.id}`}
      </p>
    </div>
  )
}

function InvoiceRow({
  list,
  invoice,
  onSend,
}: {
  list: ListInstance
  invoice: (typeof invoices)[number]
  onSend: (id: string) => void
}): React.ReactElement {
  const row = useListRow(list, invoice.id)
  return (
    <ListRow {...row.rowProps}>
      <ListRowLink href={`#${invoice.id}`} {...row.linkProps}>
        <ListRowSubject>
          <ListRowId narrow="hide">{invoice.id}</ListRowId>
          <ListRowName>{invoice.name}</ListRowName>
        </ListRowSubject>
        <ListRowFact>
          <Figure
            value={invoice.total}
            format={{ style: "currency", currency: "AUD" }}
            locale="en-AU"
          />
        </ListRowFact>
      </ListRowLink>
      <ListRowPeek label="Peek" shortcut="Space" {...row.peekTriggerProps} />
      <ListRowAction label="Send reminder" onClick={() => onSend(invoice.id)}>
        <HugeiconsIcon icon={MailSend01Icon} />
      </ListRowAction>
    </ListRow>
  )
}
