import { type CompositionNode, type LockupDocs, requireSource } from "../../item-docs/item-docs.ts"
import { ListRecords } from "./record-list.records.example.tsx"

const sources = import.meta.glob<string>("./record-list.records.example.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

const previewCard = (trigger: ReadonlyArray<CompositionNode>): CompositionNode => ({
  name: "PreviewCard",
  item: "preview-card",
  children: [
    { name: "PreviewCardTrigger", item: null, children: trigger },
    { name: "PreviewCardContent", item: null, children: [] },
  ],
})

const status: CompositionNode = { name: "InlineItem", item: "inline-item", children: [] }
const entity: CompositionNode = { name: "Entity", item: "entity", children: [] }

export const recordListLockupDocs: LockupDocs = {
  kind: "lockup",
  usage: {
    imports: `import { Entity, EntityMedia, EntityName } from "@/components/entity"
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from "@/components/preview-card"
import { CardDescription, CardName, CardSubject } from "@/components/card"
import {
  List,
  ListRow,
  ListRowFact,
  ListRowLink,
  ListRowMedia,
  ListRowName,
  ListRowSubject,
} from "@/components/list"
import { InlineItem, InlineItemLabel, InlineItemMedia } from "@/components/inline-item"
import { useList, useListRow } from "@/hooks/use-list"`,
    code: `const list = useList()

<List aria-label="Records" {...list.getListProps()}>
  <RecordRow list={list} />
</List>

function RecordRow({ list }) {
  const row = useListRow(list, "REC-104")
  return (
    <ListRow {...row.rowProps}>
      <ListRowLink href="/records/REC-104" {...row.linkProps}>
        <ListRowSubject>
          <ListRowMedia>
            <PreviewCard>
              <PreviewCardTrigger>
                <InlineItem>
                  <InlineItemMedia className="size-2.5 text-current">
                    <span className="size-2.5 rounded-full border-(length:--status-media-ring) border-current bg-[linear-gradient(90deg,currentColor_50%,transparent_50%)]" />
                  </InlineItemMedia>
                  <InlineItemLabel>In review</InlineItemLabel>
                </InlineItem>
              </PreviewCardTrigger>
              <PreviewCardContent>
                <CardSubject>
                  <CardName>In review</CardName>
                  <CardDescription>Since 3 Oct</CardDescription>
                </CardSubject>
              </PreviewCardContent>
            </PreviewCard>
          </ListRowMedia>
          <ListRowName>Quarterly access review</ListRowName>
        </ListRowSubject>
        <ListRowFact>
          <PreviewCard>
            <PreviewCardTrigger>
              <Entity>
                <EntityMedia>DP</EntityMedia>
                <EntityName>Dev Patel</EntityName>
              </Entity>
            </PreviewCardTrigger>
            <PreviewCardContent>
              <CardSubject>
                <CardName>Dev Patel</CardName>
                <CardDescription>Record owner · Platform</CardDescription>
              </CardSubject>
            </PreviewCardContent>
          </PreviewCard>
        </ListRowFact>
      </ListRowLink>
    </ListRow>
  )
}`,
    description:
      "Use a list when people scan for one record, and a table when they compare values down a column.",
  },
  composition: {
    name: "List",
    item: "list",
    children: [
      {
        name: "ListGroup",
        item: null,
        children: [
          {
            name: "ListGroupHeader",
            item: null,
            children: [
              { name: "ListRowSelect", item: null, children: [] },
              {
                name: "ListGroupTrigger",
                item: null,
                children: [
                  { name: "ListGroupName", item: null, children: [status] },
                  { name: "ListGroupCount", item: null, children: [] },
                ],
              },
              { name: "ListGroupAdd", item: null, children: [] },
            ],
          },
          { name: "ListGroupRows", item: null, children: [] },
        ],
      },
      {
        name: "ListRow",
        item: null,
        children: [
          { name: "ListRowSelect", item: null, children: [] },
          {
            name: "ListRowLink",
            item: null,
            children: [
              {
                name: "ListRowSubject",
                item: null,
                children: [
                  { name: "ListRowMedia", item: null, children: [previewCard([status, entity])] },
                  { name: "ListRowId", item: null, children: [] },
                  { name: "ListRowName", item: null, children: [] },
                  { name: "ListRowDescription", item: null, children: [] },
                ],
              },
              {
                name: "ListRowFact",
                item: null,
                children: [
                  previewCard([entity]),
                  { name: "RelativeTime", item: "relative-time", children: [] },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  examples: [
    {
      name: "record-list-records",
      title: "Records",
      description: "Use when people scan records for one that needs action.",
      Preview: ListRecords,
      source: requireSource(sources, "./record-list.records.example.tsx"),
    },
  ],
}
