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
import { useList } from "@/hooks/use-list.ts"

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
  const list = useList({ defaultExpandedValues: groups.map((group) => group.value) })
  const hintId = React.useId()
  return (
    <div className="w-full">
      <List aria-label="Records" aria-describedby={hintId} {...list.getListProps()}>
        {groups.map((group) => {
          const values = group.records.map((record) => record.id)
          return (
            <ListGroup key={group.value} {...list.getGroupProps(group.value)}>
              <ListGroupHeader>
                <ListRowSelect
                  label="Select group"
                  shortcut="X"
                  {...list.selection.getCheckboxProps(values)}
                />
                <ListGroupTrigger {...list.getGroupTriggerProps(group.value, values)}>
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
                  <ListRow key={record.id} {...list.getRowProps(record.id)}>
                    <ListRowSelect
                      label="Select"
                      shortcut="X"
                      {...list.selection.getCheckboxProps([record.id])}
                    />
                    <ListRowLink href={`#${record.id}`} {...list.getRowLinkProps(record.id)}>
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
                ))}
              </ListGroupRows>
            </ListGroup>
          )
        })}
      </List>
      <p id={hintId} className="px-2 pt-3 text-muted-foreground text-xs">
        ← collapses a group · → expands it · X selects the focused row or group
      </p>
    </div>
  )
}
