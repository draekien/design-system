import { chipDocs } from "../../components/chip/chip.docs.ts"
import { entityDocs } from "../../components/entity/entity.docs.ts"
import { type ComponentDocs, requireSource } from "../../components/item-docs.ts"
import { previewCardDocs } from "../../components/preview-card/preview-card.docs.ts"
import { EntityInRow } from "./entity-in-row.tsx"
import { EntitySentence } from "./entity-sentence.tsx"

const sources = import.meta.glob<string>("./entity-{sentence,in-row}.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const entityLockupDocs: ComponentDocs = {
  kind: "component",
  usage: {
    imports: `import { Entity, EntityMedia, EntityName } from "@/components/entity"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card"`,
    code: `<PreviewCard>
  <PreviewCardTrigger render={<a href="/people/mira" />}>
    <Entity>
      <EntityMedia>MO</EntityMedia>
      <EntityName>Mira Okafor</EntityName>
    </Entity>
  </PreviewCardTrigger>
  <PreviewCardContent>…their avatar and name, role and team…</PreviewCardContent>
</PreviewCard>`,
    description:
      "Draw every person, team or organisation named as a value as an Entity that opens their hover card; square media for a team. Make it a link to their profile unless a row or card link surrounds it. In a sentence, draw a 20px Chip holding a 16px Avatar, its name on the text's baseline.",
  },
  composition: {
    name: "PreviewCard",
    item: "preview-card",
    children: [
      {
        name: "PreviewCardTrigger",
        item: "preview-card",
        children: [
          { ...entityDocs.composition, item: "entity" },
          { ...chipDocs.composition, name: "Chip (in a sentence)", item: "chip" },
        ],
      },
      { name: "PreviewCardContent", item: "preview-card", children: [] },
    ],
  },
  examples: [
    {
      name: "entity-sentence",
      title: "In a sentence",
      description:
        "A person as a pill chip and a team as a square chip, each on the text's baseline.",
      Preview: EntitySentence,
      source: requireSource(sources, "./entity-sentence.tsx"),
    },
    {
      name: "entity-in-row",
      title: "Inside a row link",
      description:
        "The owner opens their hover card on hover but takes no tab stop; the row opens the record.",
      Preview: EntityInRow,
      source: requireSource(sources, "./entity-in-row.tsx"),
    },
  ],
  api: [...entityDocs.api, ...chipDocs.api, ...previewCardDocs.api],
}
