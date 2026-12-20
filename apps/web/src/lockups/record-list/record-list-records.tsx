import * as React from "react"
import { CardDescription, CardName, CardSubject } from "@/components/card.tsx"
import { Entity, EntityDescription, EntityMedia, EntityName } from "@/components/entity.tsx"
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
import { Status, StatusDescription, StatusMedia, StatusName } from "@/components/status.tsx"
import { useList } from "@/hooks/use-list.ts"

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
  const list = useList()
  const hintId = React.useId()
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
                <ListRowMedia>
                  <PreviewCard>
                    <PreviewCardTrigger>
                      <Status>
                        <StatusMedia fill={record.fill} />
                        <StatusName>{record.status}</StatusName>
                        <StatusDescription>{record.since}</StatusDescription>
                      </Status>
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
        ))}
      </List>
      <p id={hintId} className="px-2 pt-3 text-muted-foreground text-xs">
        ↑ ↓ move between rows · X selects the focused row
      </p>
    </div>
  )
}
