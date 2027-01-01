import * as React from "react"
import { CardDescription, CardName, CardSubject } from "@/components/card.tsx"
import { Entity, EntityDescription, EntityMedia, EntityName } from "@/components/entity.tsx"
import {
  InlineItem,
  InlineItemAddon,
  InlineItemLabel,
  InlineItemMedia,
} from "@/components/inline-item.tsx"
import {
  List,
  ListRow,
  ListRowDescription,
  ListRowFact,
  ListRowId,
  ListRowLink,
  ListRowMedia,
  ListRowName,
  ListRowSelect,
  ListRowSubject,
} from "@/components/list.tsx"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"
import { RelativeTime } from "@/components/relative-time.tsx"
import { type ListInstance, useList, useListRow } from "@/hooks/use-list.ts"
import { type Selection, useSelection, useSelectionCheckbox } from "@/hooks/use-selection.ts"
import { cn } from "@/lib/cn.ts"

const dotFill = {
  none: "border-dashed text-muted-foreground",
  half: "bg-[linear-gradient(90deg,currentColor_50%,transparent_50%)]",
  full: "bg-current",
} as const

const records = [
  {
    id: "REC-101",
    name: "Vendor onboarding checklist",
    description: "Procurement",
    fill: "none",
    status: "Draft",
    since: "since 14 Oct",
    owner: { initials: "MO", name: "Mira Okafor", team: "Security" },
    updated: "2026-10-15T10:40:00Z",
  },
  {
    id: "REC-104",
    name: "Quarterly access review",
    description: "Identity and access",
    fill: "half",
    status: "In review",
    since: "since 3 Oct",
    owner: { initials: "DP", name: "Dev Patel", team: "Platform" },
    updated: "2026-10-14T16:05:00Z",
  },
  {
    id: "REC-109",
    name: "Data retention policy",
    description: "Compliance",
    fill: "full",
    status: "Approved",
    since: "since 28 Sep",
    owner: { initials: "AL", name: "Ana Lim", team: "Legal" },
    updated: "2026-10-02T09:00:00Z",
  },
] as const

export function ListRecords(): React.ReactElement {
  const selection = useSelection()
  const list = useList({ selection, selectableValues: records.map((record) => record.id) })
  const hintId = React.useId()
  return (
    <div className="w-full">
      <List aria-label="Records" aria-describedby={hintId} {...list.getListProps()}>
        {records.map((record) => (
          <RecordRow key={record.id} list={list} selection={selection} record={record} />
        ))}
      </List>
      <p id={hintId} className="px-2 pt-3 text-muted-foreground text-xs">
        ↑ ↓ move between rows · X selects the focused row
      </p>
    </div>
  )
}

function RecordRow({
  list,
  selection,
  record,
}: {
  list: ListInstance
  selection: Selection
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
          <ListRowMedia>
            <PreviewCard>
              <PreviewCardTrigger>
                <InlineItem>
                  <InlineItemMedia className="size-2.5 text-current">
                    <span
                      className={cn(
                        "size-2.5 rounded-full border-(length:--status-media-ring) border-current",
                        dotFill[record.fill]
                      )}
                    />
                  </InlineItemMedia>
                  <InlineItemLabel>{record.status}</InlineItemLabel>
                  <InlineItemAddon>{record.since}</InlineItemAddon>
                </InlineItem>
              </PreviewCardTrigger>
              <PreviewCardContent>
                <CardSubject>
                  <CardName>{record.status}</CardName>
                  <CardDescription>{record.since}</CardDescription>
                </CardSubject>
              </PreviewCardContent>
            </PreviewCard>
          </ListRowMedia>
          <ListRowId narrow="hide">{record.id}</ListRowId>
          <ListRowName>{record.name}</ListRowName>
          <ListRowDescription>{record.description}</ListRowDescription>
        </ListRowSubject>
        <ListRowFact narrow="abbreviate">
          <PreviewCard>
            <PreviewCardTrigger>
              <Entity>
                <EntityMedia>{record.owner.initials}</EntityMedia>
                <EntityName>{record.owner.name}</EntityName>
                <EntityDescription>{record.owner.team}</EntityDescription>
              </Entity>
            </PreviewCardTrigger>
            <PreviewCardContent>
              <CardSubject>
                <CardName>{record.owner.name}</CardName>
                <CardDescription>Record owner · {record.owner.team}</CardDescription>
              </CardSubject>
            </PreviewCardContent>
          </PreviewCard>
        </ListRowFact>
        <ListRowFact narrow="hide">
          <RelativeTime dateTime={record.updated} now="2026-10-15T11:12:00Z" />
        </ListRowFact>
      </ListRowLink>
    </ListRow>
  )
}
