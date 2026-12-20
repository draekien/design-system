import type * as React from "react"
import {
  List,
  ListRow,
  ListRowFact,
  ListRowId,
  ListRowLink,
  ListRowName,
  ListRowSubject,
} from "@/components/list.tsx"
import { useList } from "@/hooks/use-list.ts"

const records = [
  { id: "REC-103", name: "Retention policy update", missing: "unavailable" },
  { id: "REC-101", name: "Incident follow-up", missing: "hidden" },
] as const

export function ChipMissing(): React.ReactElement {
  const list = useList()
  return (
    <List aria-label="Policy records" className="w-full" {...list.getListProps()}>
      {records.map((record) => (
        <ListRow key={record.id} {...list.getRowProps(record.id)}>
          <ListRowLink href={`#${record.id}`} {...list.getRowLinkProps(record.id)}>
            <ListRowSubject>
              <ListRowId>{record.id}</ListRowId>
              <ListRowName>{record.name}</ListRowName>
            </ListRowSubject>
            <ListRowFact missing={record.missing} />
          </ListRowLink>
        </ListRow>
      ))}
    </List>
  )
}
