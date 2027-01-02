import { cardDocs } from "../../item-docs/card/card.docs.ts"
import { type CompositionNode, type LockupDocs, requireSource } from "../../item-docs/item-docs.ts"
import { RecordCardEmpty } from "./record-card.empty.example.tsx"
import { RecordCardNarrow } from "./record-card.narrow.example.tsx"
import { RecordCardPictures } from "./record-card.pictures.example.tsx"

const sources = import.meta.glob<string>("./record-card.{pictures,narrow,empty}.example.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

const actionsMenu: CompositionNode = {
  name: "Menu",
  item: "menu",
  children: [
    { name: "MenuTrigger", item: null, children: [] },
    {
      name: "MenuContent",
      item: null,
      children: [
        { name: "MenuItem", item: null, children: [] },
        { name: "Separator", item: "separator", children: [] },
      ],
    },
  ],
}

export const recordCardDocs: LockupDocs = {
  kind: "lockup",
  usage: {
    imports: `import {
  Card,
  CardFact,
  CardFacts,
  CardId,
  CardLink,
  CardName,
  CardSubject,
} from "@/components/card"
import { Entity, EntityMedia, EntityName } from "@/components/entity"
import { RelativeTime } from "@/components/relative-time"
import { InlineItem, InlineItemLabel, InlineItemMedia } from "@/components/inline-item"`,
    code: `<Card render={<li />}>
  <CardSubject>
    <CardId>REC-104</CardId>
    <CardName>
      <CardLink href="/records/REC-104">Quarterly access review</CardLink>
    </CardName>
  </CardSubject>
  <CardFacts>
    <CardFact label="Status">
      <InlineItem>
        <InlineItemMedia className="size-2.5 text-current">
          <span className="size-2.5 rounded-full border-(length:--status-media-ring) border-current bg-[linear-gradient(90deg,currentColor_50%,transparent_50%)]" />
        </InlineItemMedia>
        <InlineItemLabel>In review</InlineItemLabel>
      </InlineItem>
    </CardFact>
    <CardFact label="Owner" narrow="abbreviate">
      <Entity>
        <EntityMedia>MO</EntityMedia>
        <EntityName>Mira Okafor</EntityName>
      </Entity>
    </CardFact>
    <CardFact label="Updated" narrow="hide">
      <RelativeTime dateTime="2026-10-15T09:12:00Z" now="2026-10-15T11:12:00Z" />
    </CardFact>
  </CardFacts>
</Card>`,
    description:
      "Draw each fact with its own component, in the same order on every card. Lay record cards in a grid with gap-related between them.",
  },
  composition: {
    name: "Records",
    item: null,
    children: [
      {
        ...cardDocs.composition,
        item: "card",
        children: cardDocs.composition.children.map((part) =>
          part.name === "CardAside" ? { ...part, children: [...part.children, actionsMenu] } : part
        ),
      },
    ],
  },
  examples: [
    {
      name: "record-card-pictures",
      title: "Pictures",
      description: "Use when people recognise records by their pictures.",
      Preview: RecordCardPictures,
      source: requireSource(sources, "./record-card.pictures.example.tsx"),
    },
    {
      name: "record-card-narrow",
      title: "Narrow",
      description: "Use when the grid's cards are narrow.",
      Preview: RecordCardNarrow,
      source: requireSource(sources, "./record-card.narrow.example.tsx"),
    },
    {
      name: "record-card-empty",
      title: "No records",
      description: "Use when no record matches, to say what makes one appear.",
      Preview: RecordCardEmpty,
      source: requireSource(sources, "./record-card.empty.example.tsx"),
    },
  ],
}
