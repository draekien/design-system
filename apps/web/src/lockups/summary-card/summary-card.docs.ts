import { cardDocs } from "../../item-docs/card/card.docs.ts"
import { type LockupDocs, requireSource } from "../../item-docs/item-docs.ts"
import { SummaryCardMissing } from "./summary-card.missing.example.tsx"

const sources = import.meta.glob<string>("./summary-card.missing.example.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const summaryCardDocs: LockupDocs = {
  kind: "lockup",
  usage: {
    imports: `import {
  Card,
  CardFact,
  CardFacts,
  CardId,
  CardName,
  CardSubject,
} from "@/components/card"
import { Entity, EntityMedia, EntityName } from "@/components/entity"
import { Status, StatusMedia, StatusName } from "@/components/status"`,
    code: `<Card render={<section aria-label="Quarterly access review properties" />}>
  <CardSubject>
    <CardId>REC-104</CardId>
    <CardName>Quarterly access review</CardName>
  </CardSubject>
  <CardFacts layout="labelled">
    <CardFact label="Status">
      <Status>
        <StatusMedia fill="half" />
        <StatusName>In review</StatusName>
      </Status>
    </CardFact>
    <CardFact label="Assignee">
      <Entity>
        <EntityMedia>JL</EntityMedia>
        <EntityName>Jonas Lindqvist</EntityName>
      </Entity>
    </CardFact>
    <CardFact label="Due">22 Oct 2026</CardFact>
  </CardFacts>
</Card>`,
    description:
      "Put one property per line after the record's name, which holds the CardLink to the record.",
  },
  composition: {
    name: "RecordProperties",
    item: null,
    children: [{ ...cardDocs.composition, item: "card" }],
  },
  examples: [
    {
      name: "summary-card-missing",
      title: "Missing values",
      description: "Use when a property failed to load or the caller may not see it.",
      Preview: SummaryCardMissing,
      source: requireSource(sources, "./summary-card.missing.example.tsx"),
    },
  ],
}
