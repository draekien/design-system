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
import { type ListInstance, useList, useListRow } from "@/hooks/use-list.ts"

const records = [
  { id: "REC-103", name: "Retention policy update", missing: "unavailable" },
  { id: "REC-101", name: "Incident follow-up", missing: "hidden" },
] as const

export function ChipMissing(): React.ReactElement {
  const list = useList()
  return (
    <List aria-label="Policy records" className="w-full" {...list.getListProps()}>
      {records.map((record) => (
        <RecordRow key={record.id} list={list} record={record} />
      ))}
    </List>
  )
}

function RecordRow({
  list,
  record,
}: {
  list: ListInstance
  record: (typeof records)[number]
}): React.ReactElement {
  const row = useListRow(list, record.id)
  return (
    <ListRow {...row.rowProps}>
      <ListRowLink href={`#${record.id}`} {...row.linkProps}>
        <ListRowSubject>
          <ListRowId>{record.id}</ListRowId>
          <ListRowName>{record.name}</ListRowName>
        </ListRowSubject>
        <ListRowFact missing={record.missing} />
      </ListRowLink>
    </ListRow>
  )
}
