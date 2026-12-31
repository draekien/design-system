import type { Avatar } from "@/components/avatar.tsx"
import type { Entity, EntityDescription, EntityMedia, EntityName } from "@/components/entity.tsx"
import { type ApiTable, type ComponentDocs, renderProp, requireSource } from "../item-docs.ts"
import { EntityInRow } from "./entity.in-row.example.tsx"
import { EntityPicture } from "./entity.picture.example.tsx"
import { EntitySentence } from "./entity.sentence.example.tsx"
import { EntityTruncation } from "./entity.truncation.example.tsx"

const sources = import.meta.glob<string>(
  [
    "./*.tsx",
    "!./*.test.tsx",
    "!./*.specifications.tsx",
    "!./*.guidelines.tsx",
    "!./*.accessibility.tsx",
  ],
  {
    query: "?raw",
    import: "default",
    eager: true,
  }
)

const span = { label: "<span>", href: null }

export const entityDocs: ComponentDocs = {
  kind: "component",
  summary: [
    { term: "Parts", detail: "an avatar, a name and an optional one-line description" },
    { term: "Media", detail: "initials, a picture or a gradient drawn from a seed" },
    { term: "Two shapes", detail: "a circle for a person, a square for a team or organization" },
    {
      term: "Media alone",
      detail: "in ListRowMedia, and in a list, table or card part abbreviated on a narrow width",
    },
    { term: "Narrow", detail: "the description truncates before the name" },
    { term: "Screen readers", detail: "the media is hidden, so the name names the entity" },
  ],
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
      source: requireSource(sources, "./entity.truncation.example.tsx"),
    },
    {
      name: "entity-picture",
      title: "Picture",
      description: "Use when an entity needs a picture, or a square for a team.",
      Preview: EntityPicture,
      source: requireSource(sources, "./entity.picture.example.tsx"),
    },
    {
      name: "entity-sentence",
      title: "In a sentence",
      description: "Use when a person or team is named inside running text.",
      Preview: EntitySentence,
      source: requireSource(sources, "./entity.sentence.example.tsx"),
    },
    {
      name: "entity-in-row",
      title: "Inside a row link",
      description: "Use when a person is named inside a row that is itself a link.",
      Preview: EntityInRow,
      source: requireSource(sources, "./entity.in-row.example.tsx"),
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
