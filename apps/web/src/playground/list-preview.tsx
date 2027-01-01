import { CardName, CardSubject } from "@workspace/registry/components/card.tsx"
import { Entity, EntityMedia, EntityName } from "@workspace/registry/components/entity.tsx"
import { InlineItem, InlineItemLabel } from "@workspace/registry/components/inline-item.tsx"
import {
  List,
  ListRow,
  ListRowFact,
  ListRowId,
  ListRowLink,
  ListRowMedia,
  ListRowName,
  ListRowSelect,
  ListRowSubject,
} from "@workspace/registry/components/list.tsx"
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from "@workspace/registry/components/preview-card.tsx"
import { type ListInstance, useList, useListRow } from "@workspace/registry/hooks/use-list.ts"
import {
  type Selection,
  useSelection,
  useSelectionCheckbox,
} from "@workspace/registry/hooks/use-selection.ts"
import * as React from "react"
import { StatusDot } from "../lockups/shared/status-dot.tsx"

const listRecords = [
  {
    id: "REC-101",
    name: "Vendor onboarding checklist",
    fill: "none",
    status: "Draft",
    owner: { initials: "MO", name: "Mira Okafor" },
  },
  {
    id: "REC-104",
    name: "Quarterly access review",
    fill: "half",
    status: "In review",
    owner: { initials: "DP", name: "Dev Patel" },
  },
  {
    id: "REC-109",
    name: "Data retention policy",
    fill: "full",
    status: "Approved",
    owner: { initials: "AL", name: "Ana Lim" },
  },
] as const

export function ListPreviewRow({
  list,
  selection,
  record,
}: {
  list: ListInstance
  selection: Selection
  record: (typeof listRecords)[number]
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
                  <StatusDot fill={record.fill} />
                  <InlineItemLabel>{record.status}</InlineItemLabel>
                </InlineItem>
              </PreviewCardTrigger>
              <PreviewCardContent>
                <CardSubject>
                  <CardName>{record.status}</CardName>
                </CardSubject>
              </PreviewCardContent>
            </PreviewCard>
          </ListRowMedia>
          <ListRowId narrow="hide">{record.id}</ListRowId>
          <ListRowName>{record.name}</ListRowName>
        </ListRowSubject>
        <ListRowFact narrow="abbreviate">
          <Entity>
            <EntityMedia>{record.owner.initials}</EntityMedia>
            <EntityName>{record.owner.name}</EntityName>
          </Entity>
        </ListRowFact>
      </ListRowLink>
    </ListRow>
  )
}

export function ListPreview(): React.ReactElement {
  const selection = useSelection()
  const list = useList({ selection, selectableValues: listRecords.map((record) => record.id) })
  const hintId = React.useId()
  return (
    <div className="w-full">
      <List aria-label="Records" aria-describedby={hintId} {...list.getListProps()}>
        {listRecords.map((record) => (
          <ListPreviewRow key={record.id} list={list} selection={selection} record={record} />
        ))}
      </List>
      <p id={hintId} className="px-2 pt-3 text-muted-foreground text-xs">
        ↑ ↓ move between rows · X selects the focused row
      </p>
    </div>
  )
}
