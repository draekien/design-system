import * as React from "react"
import {
  List,
  ListPeek,
  ListRow,
  ListRowId,
  ListRowLink,
  ListRowName,
  ListRowPeek,
  ListRowSelect,
  ListRowSubject,
} from "@/components/list.tsx"
import { useList } from "@/hooks/use-list.ts"

const records = [
  { id: "REC-101", name: "Vendor onboarding checklist", owner: "Mira Okafor" },
  { id: "REC-104", name: "Quarterly access review", owner: "Dev Patel" },
  { id: "REC-109", name: "Data retention policy", owner: "Ana Lim" },
] as const

export function UseListRecords(): React.ReactElement {
  const list = useList()
  const hintId = React.useId()
  const peekId = React.useId()
  const peeked = records.find((record) => list.peek.isPeeked(record.id))
  return (
    <div className="w-full">
      <List aria-label="Records" aria-describedby={hintId} {...list.getListProps()}>
        {records.map((record) => (
          <ListRow key={record.id} {...list.getRowProps(record.id)}>
            <ListRowSelect
              label="Select"
              shortcut="X"
              {...list.selection.getCheckboxProps([record.id])}
            />
            <ListRowLink href={`#${record.id}`} {...list.getRowLinkProps(record.id)}>
              <ListRowSubject>
                <ListRowId>{record.id}</ListRowId>
                <ListRowName>{record.name}</ListRowName>
              </ListRowSubject>
            </ListRowLink>
            <ListRowPeek
              label="Peek"
              shortcut="Space"
              aria-controls={peekId}
              {...list.getPeekTriggerProps(record.id)}
            />
          </ListRow>
        ))}
        <ListPeek id={peekId} aria-label="Peek" {...list.getPeekProps()}>
          {peeked === undefined ? null : (
            <p className="text-sm">
              {peeked.name} is owned by {peeked.owner}.
            </p>
          )}
        </ListPeek>
      </List>
      <p id={hintId} className="px-2 pt-3 text-muted-foreground text-xs">
        ↑ ↓ move between rows · Space peeks · X selects · Esc closes peek, then clears the selection
      </p>
      <p role="status" className="px-2 pt-1 text-muted-foreground text-xs">
        {list.selection.selectedValues.length} selected
      </p>
    </div>
  )
}
