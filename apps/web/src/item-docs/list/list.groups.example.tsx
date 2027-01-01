import * as React from "react"
import { CardName, CardSubject } from "@/components/card.tsx"
import { InlineItem, InlineItemLabel, InlineItemMedia } from "@/components/inline-item.tsx"
import {
  List,
  ListGroup,
  ListGroupAdd,
  ListGroupCount,
  ListGroupHeader,
  ListGroupName,
  ListGroupRows,
  ListGroupTrigger,
  ListRow,
  ListRowId,
  ListRowLink,
  ListRowMedia,
  ListRowName,
  ListRowSelect,
  ListRowSubject,
} from "@/components/list.tsx"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"
import { useExpansion } from "@/hooks/use-expansion.ts"
import { type ListInstance, useList, useListGroup, useListRow } from "@/hooks/use-list.ts"
import { type Selection, useSelection, useSelectionCheckbox } from "@/hooks/use-selection.ts"
import { cn } from "@/lib/cn.ts"

const dotFill = {
  none: "border-dashed text-muted-foreground",
  half: "bg-[linear-gradient(90deg,currentColor_50%,transparent_50%)]",
  full: "bg-current",
} as const

type Group = {
  value: string
  name: string
  fill: "half" | "full"
  records: ReadonlyArray<{ id: string; name: string }>
}

const initialGroups: ReadonlyArray<Group> = [
  {
    value: "in-review",
    name: "In review",
    fill: "half",
    records: [
      { id: "REC-104", name: "Quarterly access review" },
      { id: "REC-107", name: "Incident response runbook" },
    ],
  },
  {
    value: "approved",
    name: "Approved",
    fill: "full",
    records: [{ id: "REC-109", name: "Data retention policy" }],
  },
]

export function ListGroups(): React.ReactElement {
  const selection = useSelection()
  const [groups, setGroups] = React.useState(initialGroups)
  const [result, setResult] = React.useState<string | null>(null)
  const expansion = useExpansion({
    defaultExpandedValues: initialGroups.map((group) => group.value),
  })
  const list = useList({
    selection,
    expansion,
    selectableValues: groups.flatMap((group) => group.records.map((record) => record.id)),
  })
  const hintId = React.useId()

  function handleAdd(added: Group) {
    const id = `REC-${107 + groups.flatMap((group) => group.records).length}`
    setGroups((previous) =>
      previous.map((group) =>
        group.value === added.value
          ? { ...group, records: [...group.records, { id, name: "Untitled record" }] }
          : group
      )
    )
    list.setExpanded(added.value, true)
    setResult(`Added ${id} to ${added.name}`)
  }

  return (
    <div className="w-full">
      <List aria-label="Records" aria-describedby={hintId} {...list.getListProps()}>
        {groups.map((group) => (
          <RecordGroup
            key={group.value}
            list={list}
            selection={selection}
            group={group}
            onAdd={handleAdd}
          />
        ))}
      </List>
      <p id={hintId} className="px-2 pt-3 text-muted-foreground text-xs">
        ← collapses a group · → expands it · X selects the focused row or group
      </p>
      <p aria-live="polite" className="min-h-5 px-2 pt-1 text-sm">
        {result}
      </p>
    </div>
  )
}

function RecordGroup({
  list,
  selection,
  group,
  onAdd,
}: {
  list: ListInstance
  selection: Selection
  group: Group
  onAdd: (group: Group) => void
}): React.ReactElement {
  const values = group.records.map((record) => record.id)
  const { groupProps, triggerProps } = useListGroup(list, group.value, values)
  return (
    <ListGroup {...groupProps}>
      <ListGroupHeader>
        <ListRowSelect
          label="Select group"
          shortcut="X"
          {...useSelectionCheckbox(selection, values)}
        />
        <ListGroupTrigger {...triggerProps}>
          <ListGroupName>
            <InlineItem>
              <InlineItemMedia className="size-2.5 text-current">
                <span
                  className={cn(
                    "size-2.5 rounded-full border-(length:--status-media-ring) border-current",
                    dotFill[group.fill]
                  )}
                />
              </InlineItemMedia>
              <InlineItemLabel>{group.name}</InlineItemLabel>
            </InlineItem>
          </ListGroupName>
          <ListGroupCount>{group.records.length}</ListGroupCount>
        </ListGroupTrigger>
        <ListGroupAdd label="Add" onClick={() => onAdd(group)} />
      </ListGroupHeader>
      <ListGroupRows>
        {group.records.map((record) => (
          <RecordRow
            key={record.id}
            list={list}
            selection={selection}
            group={group}
            record={record}
          />
        ))}
      </ListGroupRows>
    </ListGroup>
  )
}

function RecordRow({
  list,
  selection,
  group,
  record,
}: {
  list: ListInstance
  selection: Selection
  group: Group
  record: Group["records"][number]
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
          <ListRowMedia>
            <PreviewCard>
              <PreviewCardTrigger>
                <InlineItem>
                  <InlineItemMedia className="size-2.5 text-current">
                    <span
                      className={cn(
                        "size-2.5 rounded-full border-(length:--status-media-ring) border-current",
                        dotFill[group.fill]
                      )}
                    />
                  </InlineItemMedia>
                  <InlineItemLabel>{group.name}</InlineItemLabel>
                </InlineItem>
              </PreviewCardTrigger>
              <PreviewCardContent>
                <CardSubject>
                  <CardName>{group.name}</CardName>
                </CardSubject>
              </PreviewCardContent>
            </PreviewCard>
          </ListRowMedia>
          <ListRowId>{record.id}</ListRowId>
          <ListRowName>{record.name}</ListRowName>
        </ListRowSubject>
      </ListRowLink>
    </ListRow>
  )
}
