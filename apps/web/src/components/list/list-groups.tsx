import * as React from "react"
import { CardName, CardSubject } from "@/components/card.tsx"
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
import { Status, StatusMedia, StatusName } from "@/components/status.tsx"
import { useExpansion } from "@/hooks/use-expansion.ts"
import { type ListInstance, useList, useListGroup, useListRow } from "@/hooks/use-list.ts"
import { type Selection, useSelection, useSelectionCheckbox } from "@/hooks/use-selection.ts"

const groups = [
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
] as const

export function ListGroups(): React.ReactElement {
  const selection = useSelection()
  const expansion = useExpansion({ defaultExpandedValues: groups.map((group) => group.value) })
  const list = useList({ selection, expansion })
  const hintId = React.useId()
  return (
    <div className="w-full">
      <List aria-label="Records" aria-describedby={hintId} {...list.getListProps()}>
        {groups.map((group) => (
          <RecordGroup key={group.value} list={list} selection={selection} group={group} />
        ))}
      </List>
      <p id={hintId} className="px-2 pt-3 text-muted-foreground text-xs">
        ← collapses a group · → expands it · X selects the focused row or group
      </p>
    </div>
  )
}

type Group = (typeof groups)[number]

function RecordGroup({
  list,
  selection,
  group,
}: {
  list: ListInstance
  selection: Selection
  group: Group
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
            <Status>
              <StatusMedia fill={group.fill} />
              <StatusName>{group.name}</StatusName>
            </Status>
          </ListGroupName>
          <ListGroupCount>{group.records.length}</ListGroupCount>
        </ListGroupTrigger>
        <ListGroupAdd label="Add" />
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
                <Status>
                  <StatusMedia fill={group.fill} />
                  <StatusName>{group.name}</StatusName>
                </Status>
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
