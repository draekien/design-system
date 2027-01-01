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
import { type ListInstance, useList, useListPeek, useListRow } from "@/hooks/use-list.ts"
import { type Peek, usePeek, usePeekValue } from "@/hooks/use-peek.ts"
import {
  type Selection,
  useSelectedValues,
  useSelection,
  useSelectionCheckbox,
} from "@/hooks/use-selection.ts"

const records = [
  { id: "REC-101", name: "Vendor onboarding checklist", owner: "Mira Okafor" },
  { id: "REC-104", name: "Quarterly access review", owner: "Dev Patel" },
  { id: "REC-109", name: "Data retention policy", owner: "Ana Lim" },
] as const

export function UseListRecords(): React.ReactElement {
  const selection = useSelection()
  const peek = usePeek()
  const list = useList({ selection, peek, selectableValues: records.map((record) => record.id) })
  const hintId = React.useId()
  const peekId = React.useId()
  return (
    <div className="w-full">
      <List aria-label="Records" aria-describedby={hintId} {...list.getListProps()}>
        {records.map((record) => (
          <RecordRow
            key={record.id}
            list={list}
            selection={selection}
            peekId={peekId}
            record={record}
          />
        ))}
        <RecordPeek list={list} peek={peek} id={peekId} />
      </List>
      <p id={hintId} className="px-2 pt-3 text-muted-foreground text-xs">
        ↑ ↓ move between rows · Space peeks · X selects · Esc closes peek, then clears the selection
      </p>
      <SelectedCount selection={selection} />
    </div>
  )
}

function RecordRow({
  list,
  selection,
  peekId,
  record,
}: {
  list: ListInstance
  selection: Selection
  peekId: string
  record: (typeof records)[number]
}): React.ReactElement {
  const row = useListRow(list, record.id)
  return (
    <ListRow {...row.rowProps}>
      <ListRowSelect
        label="Select"
        shortcut="X"
        {...useSelectionCheckbox(selection, [record.id])}
      />
      <ListRowLink href={`#${record.id}`} {...row.linkProps}>
        <ListRowSubject>
          <ListRowId>{record.id}</ListRowId>
          <ListRowName>{record.name}</ListRowName>
        </ListRowSubject>
      </ListRowLink>
      <ListRowPeek label="Peek" shortcut="Space" aria-controls={peekId} {...row.peekTriggerProps} />
    </ListRow>
  )
}

function RecordPeek({
  list,
  peek,
  id,
}: {
  list: ListInstance
  peek: Peek
  id: string
}): React.ReactElement {
  const peekValue = usePeekValue(peek)
  const peeked = records.find((record) => record.id === peekValue)
  return (
    <ListPeek id={id} aria-label="Peek" {...useListPeek(list)}>
      {peeked === undefined ? null : (
        <p className="text-sm">
          {peeked.name} is owned by {peeked.owner}.
        </p>
      )}
    </ListPeek>
  )
}

function SelectedCount({ selection }: { selection: Selection }): React.ReactElement {
  return (
    <p role="status" className="px-2 pt-1 text-muted-foreground text-xs">
      {useSelectedValues(selection).length} selected
    </p>
  )
}
