import type { Avatar } from "@/components/avatar.tsx"
import type { Entity, EntityDescription, EntityMedia, EntityName } from "@/components/entity.tsx"
import { type ApiTable, type ComponentDocs, renderProp, requireSource } from "../item-docs.ts"
import { EntityInRow } from "./entity-in-row.tsx"
import { EntityPicture } from "./entity-picture.tsx"
import { EntitySentence } from "./entity-sentence.tsx"
import { EntityTruncation } from "./entity-truncation.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

const span = { label: "<span>", href: null }

export const entityDocs: ComponentDocs = {
  kind: "component",
  usage: {
    imports: `import { Entity, EntityMedia, EntityName } from "@/components/entity"`,
    code: `<Entity>
  <EntityMedia>MO</EntityMedia>
  <EntityName>Mira Okafor</EntityName>
</Entity>`,
    description: null,
  },
  composition: {
    name: "Entity",
    item: null,
    children: [
      { name: "EntityMedia", item: "avatar", children: [] },
      { name: "EntityName", item: null, children: [] },
      { name: "EntityDescription", item: null, children: [] },
    ],
  },
  examples: [
    {
      name: "entity-truncation",
      title: "Truncation",
      description: "Use when a name and description must fit a narrow column.",
      Preview: EntityTruncation,
      source: requireSource(sources, "./entity-truncation.tsx"),
    },
    {
      name: "entity-picture",
      title: "Picture",
      description: "Use when an entity needs a picture, or a square for a team.",
      Preview: EntityPicture,
      source: requireSource(sources, "./entity-picture.tsx"),
    },
    {
      name: "entity-sentence",
      title: "In a sentence",
      description: "Use when a person or team is named inside running text.",
      Preview: EntitySentence,
      source: requireSource(sources, "./entity-sentence.tsx"),
    },
    {
      name: "entity-in-row",
      title: "Inside a row link",
      description: "Use when a person is named inside a row that is itself a link.",
      Preview: EntityInRow,
      source: requireSource(sources, "./entity-in-row.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "Entity",
      spreads: span,
      props: {
        render: renderProp,
      } satisfies ApiTable<typeof Entity, "span">,
    },
    {
      kind: "part",
      name: "EntityMedia",
      spreads: { label: "Avatar", href: "/playground/components/avatar/code" },
      props: {} satisfies ApiTable<typeof EntityMedia, typeof Avatar>,
    },
    {
      kind: "part",
      name: "EntityName",
      spreads: span,
      props: {
        render: renderProp,
      } satisfies ApiTable<typeof EntityName, "span">,
    },
    {
      kind: "part",
      name: "EntityDescription",
      spreads: span,
      props: {
        render: renderProp,
      } satisfies ApiTable<typeof EntityDescription, "span">,
    },
  ],
}
