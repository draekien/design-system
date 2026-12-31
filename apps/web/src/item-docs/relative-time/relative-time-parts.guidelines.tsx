import type * as React from "react"
import {
  List,
  ListRow,
  ListRowFact,
  ListRowLink,
  ListRowName,
  ListRowSubject,
} from "@/components/list.tsx"
import { type ListInstance, useList, useListRow } from "@/hooks/use-list.ts"
import { Moment } from "./relative-time-parts.specifications.tsx"

const edits = [
  { id: "harbour", name: "Harbour Print", at: "threeMinutes" },
  { id: "northside", name: "Northside", at: "threeMonths" },
] as const

export function EditList({ narrow }: { narrow: "keep" | "abbreviate" }): React.ReactElement {
  const list = useList()
  return (
    <div className="w-full max-w-64">
      <List aria-label={`Last edited, ${narrow}`} {...list.getListProps()}>
        {edits.map((edit) => (
          <EditRow key={edit.id} list={list} edit={edit} narrow={narrow} />
        ))}
      </List>
    </div>
  )
}

function EditRow({
  list,
  edit,
  narrow,
}: {
  list: ListInstance
  edit: (typeof edits)[number]
  narrow: "keep" | "abbreviate"
}): React.ReactElement {
  const row = useListRow(list, edit.id)
  return (
    <ListRow {...row.rowProps}>
      <ListRowLink href={`#${edit.id}`} {...row.linkProps}>
        <ListRowSubject>
          <ListRowName>{edit.name}</ListRowName>
        </ListRowSubject>
        <ListRowFact narrow={narrow}>
          <Moment at={edit.at} />
        </ListRowFact>
      </ListRowLink>
    </ListRow>
  )
}
