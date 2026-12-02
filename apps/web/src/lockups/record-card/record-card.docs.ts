import { cardDocs } from "../../components/card/card.docs.ts"
import { type LockupDocs, requireSource } from "../../components/item-docs.ts"
import { RecordCardEmpty } from "./record-card-empty.tsx"
import { RecordCardNarrow } from "./record-card-narrow.tsx"
import { RecordCardPictures } from "./record-card-pictures.tsx"

const sources = import.meta.glob<string>("./record-card-{pictures,narrow,empty}.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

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
import { Status, StatusMedia, StatusName } from "@/components/status"`,
    code: `<Card render={<li />}>
  <CardSubject>
    <CardId>REC-104</CardId>
    <CardName>
      <CardLink href="/records/REC-104">Quarterly access review</CardLink>
    </CardName>
  </CardSubject>
  <CardFacts>
    <CardFact label="Status">
      <Status>
        <StatusMedia fill="half" />
        <StatusName>In review</StatusName>
      </Status>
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
    children: [{ ...cardDocs.composition, item: "card" }],
  },
  examples: [
    {
      name: "record-card-pictures",
      title: "Pictures",
      description: "Use when people recognise records by their pictures.",
      Preview: RecordCardPictures,
      source: requireSource(sources, "./record-card-pictures.tsx"),
    },
    {
      name: "record-card-narrow",
      title: "Narrow",
      description: "Use when the grid's cards are narrow.",
      Preview: RecordCardNarrow,
      source: requireSource(sources, "./record-card-narrow.tsx"),
    },
    {
      name: "record-card-empty",
      title: "No records",
      description: "Use when no record matches, to say what makes one appear.",
      Preview: RecordCardEmpty,
      source: requireSource(sources, "./record-card-empty.tsx"),
    },
  ],
}
