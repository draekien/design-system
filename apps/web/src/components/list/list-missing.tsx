import * as React from "react"
import { Figure } from "@/components/figure.tsx"
import {
  List,
  ListPeek,
  ListRow,
  ListRowFact,
  ListRowId,
  ListRowLink,
  ListRowName,
  ListRowPeek,
  ListRowSubject,
} from "@/components/list.tsx"
import { type ListInstance, useList, useListPeek, useListRow } from "@/hooks/use-list.ts"
import { type Peek, usePeek, usePeekValue } from "@/hooks/use-peek.ts"

const invoices = [
  { id: "INV-2041", name: "Harbour Print Co.", total: 12_840.5, missing: null },
  { id: "INV-2042", name: "Northside Logistics", total: 3_215, missing: "unavailable" },
  { id: "INV-2043", name: "Lumen Studio", total: 8_400, missing: "hidden" },
] as const

export function ListMissing(): React.ReactElement {
  const peek = usePeek()
  const list = useList({ peek })
  const hintId = React.useId()
  const peekId = React.useId()
  return (
    <div className="w-full">
      <List aria-label="Invoices" aria-describedby={hintId} {...list.getListProps()}>
        {invoices.map((invoice) => (
          <InvoiceRow key={invoice.id} list={list} peekId={peekId} invoice={invoice} />
        ))}
        <InvoicePeek list={list} peek={peek} id={peekId} />
      </List>
      <p id={hintId} className="px-2 pt-3 text-muted-foreground text-xs">
        ↑ ↓ move between rows · Space peeks the focused row
      </p>
    </div>
  )
}

function InvoiceRow({
  list,
  peekId,
  invoice,
}: {
  list: ListInstance
  peekId: string
  invoice: (typeof invoices)[number]
}): React.ReactElement {
  const row = useListRow(list, invoice.id)
  return (
    <ListRow {...row.rowProps}>
      <ListRowLink href={`#${invoice.id}`} aria-controls={peekId} {...row.linkProps}>
        <ListRowSubject>
          <ListRowId narrow="hide">{invoice.id}</ListRowId>
          <ListRowName>{invoice.name}</ListRowName>
        </ListRowSubject>
        {invoice.missing === null ? (
          <ListRowFact>
            <Figure
              value={invoice.total}
              format={{ style: "currency", currency: "AUD" }}
              locale="en-AU"
            />
          </ListRowFact>
        ) : (
          <ListRowFact missing={invoice.missing} />
        )}
      </ListRowLink>
      <ListRowPeek label="Peek" shortcut="Space" aria-controls={peekId} {...row.peekTriggerProps} />
    </ListRow>
  )
}

function InvoicePeek({
  list,
  peek,
  id,
}: {
  list: ListInstance
  peek: Peek
  id: string
}): React.ReactElement {
  const peekValue = usePeekValue(peek)
  const peeked = invoices.find((invoice) => invoice.id === peekValue)
  return (
    <ListPeek id={id} aria-label="Peek" {...useListPeek(list)}>
      {peeked === undefined ? null : (
        <p className="text-sm">
          {peeked.name}, invoice {peeked.id}
        </p>
      )}
    </ListPeek>
  )
}
