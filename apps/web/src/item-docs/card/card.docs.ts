import type {
  Card,
  CardAction,
  CardAside,
  CardDescription,
  CardFact,
  CardFacts,
  CardFooter,
  CardId,
  CardLink,
  CardMedia,
  CardMissing,
  CardName,
  CardSubject,
} from "@/components/card.tsx"
import { type ApiTable, type ComponentDocs, renderProp, requireSource } from "../item-docs.ts"
import { CardAsideActions } from "./card.aside-actions.example.tsx"
import { CardGenerated } from "./card.generated.example.tsx"
import { CardIndexTab } from "./card.index-tab.example.tsx"
import { CardLabelled } from "./card.labelled.example.tsx"
import { CardRecord } from "./card.record.example.tsx"
import { CardTray } from "./card.tray.example.tsx"
import { CardTypeset } from "./card.typeset.example.tsx"

export const cardSources = import.meta.glob<string>(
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

const icon = {
  type: "ReactNode",
  required: false,
  default: null,
} as const

export const cardDocs: ComponentDocs = {
  kind: "component",
  summary: [
    { term: "Holds", detail: "one record or one figure" },
    { term: "Link", detail: "CardLink in the name covers the whole card" },
    { term: "Facts", detail: "in a row (the default), labelled or as bullets" },
    { term: "Actions", detail: "in CardAside, shown on hover or focus, and always on touch" },
    { term: "Picture", detail: "a picture, an empty box with its reason, or a generated cover" },
    { term: "Person", detail: "an Avatar in CardSubject crops the cover to 3:1" },
    { term: "Narrow", detail: "facts can abbreviate or hide as the card narrows" },
  ],
  usage: {
    imports: `import {
  Card,
  CardAside,
  CardFact,
  CardFacts,
  CardId,
  CardLink,
  CardName,
  CardSubject,
} from "@/components/card"`,
    code: `<Card>
  <CardSubject>
    <CardId>REC-104</CardId>
    <CardName>
      <CardLink href="/records/REC-104">Quarterly access review</CardLink>
    </CardName>
  </CardSubject>
  <CardAside>In review</CardAside>
  <CardFacts>
    <CardFact label="Workspace">Billing</CardFact>
  </CardFacts>
</Card>`,
    description:
      "Put the link in the name; it covers the whole card. A CardAside placed anywhere among the children takes the top right. Pass icons from your own icon library.",
  },
  composition: {
    name: "Card",
    item: null,
    children: [
      {
        name: "CardSubject",
        item: null,
        children: [
          { name: "CardMedia", item: null, children: [] },
          { name: "CardId", item: null, children: [] },
          {
            name: "CardName",
            item: null,
            children: [{ name: "CardLink", item: null, children: [] }],
          },
          { name: "CardDescription", item: null, children: [] },
        ],
      },
      {
        name: "CardAside",
        item: null,
        children: [{ name: "CardAction", item: null, children: [] }],
      },
      {
        name: "CardFacts",
        item: null,
        children: [
          {
            name: "CardFact",
            item: null,
            children: [{ name: "CardMissing", item: null, children: [] }],
          },
        ],
      },
      { name: "CardFooter", item: null, children: [] },
    ],
  },
  examples: [
    {
      name: "card-record",
      title: "Record",
      description: "Use for a record in a list whose summary is read on some visits only.",
      Preview: CardRecord,
      source: requireSource(cardSources, "./card.record.example.tsx"),
    },
    {
      name: "card-labelled",
      title: "Labelled facts",
      description: "Use when the property names are the information, such as compared figures.",
      Preview: CardLabelled,
      source: requireSource(cardSources, "./card.labelled.example.tsx"),
    },
    {
      name: "card-aside-actions",
      title: "Aside actions",
      description:
        "Use when a record's actions must stay out of sight until the pointer or focus reaches the card.",
      Preview: CardAsideActions,
      source: requireSource(cardSources, "./card.aside-actions.example.tsx"),
    },
    {
      name: "card-tray",
      title: "Tray",
      description: "Use when the facts need a surface of their own, apart from the subject.",
      Preview: CardTray,
      source: requireSource(cardSources, "./card.tray.example.tsx"),
    },
    {
      name: "card-typeset",
      title: "Typeset",
      description: "Use when the card sits on a page of text and needs no fills.",
      Preview: CardTypeset,
      source: requireSource(cardSources, "./card.typeset.example.tsx"),
    },
    {
      name: "card-generated",
      title: "Generated cover",
      description:
        "Use on a person card when people may have no cover photo, so each card still looks different.",
      Preview: CardGenerated,
      source: requireSource(cardSources, "./card.generated.example.tsx"),
    },
    {
      name: "card-index-tab",
      title: "Index tab",
      description:
        "Use for a single card whose ID reads as a label; leave room above it for the tab.",
      Preview: CardIndexTab,
      source: requireSource(cardSources, "./card.index-tab.example.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "Card",
      spreads: { label: "<div>", href: null },
      props: {
        render: renderProp,
      } satisfies ApiTable<typeof Card, "div">,
    },
    {
      kind: "part",
      name: "CardSubject",
      spreads: { label: "<div>", href: null },
      props: {
        render: renderProp,
      } satisfies ApiTable<typeof CardSubject, "div">,
    },
    {
      kind: "part",
      name: "CardMedia",
      spreads: { label: "<img> or <div>", href: null },
      props: {
        kind: {
          type: '"picture" | "missing" | "generated"',
          required: true,
          default: null,
        },
        src: {
          type: "string",
          required: false,
          default: null,
        },
        alt: {
          type: "string",
          required: false,
          default: '""',
        },
        reason: {
          type: '"No picture" | "Hidden"',
          required: false,
          default: null,
        },
        seed: {
          type: "string",
          required: false,
          default: null,
        },
        icon: { ...icon },
      } satisfies ApiTable<typeof CardMedia, "div">,
    },
    {
      kind: "part",
      name: "CardId",
      spreads: { label: "<span>", href: null },
      props: {
        render: renderProp,
      } satisfies ApiTable<typeof CardId, "span">,
    },
    {
      kind: "part",
      name: "CardName",
      spreads: { label: "<h3>", href: null },
      props: {
        render: renderProp,
      } satisfies ApiTable<typeof CardName, "h3">,
    },
    {
      kind: "part",
      name: "CardLink",
      spreads: { label: "<a>", href: null },
      props: {
        render: renderProp,
      } satisfies ApiTable<typeof CardLink, "a">,
    },
    {
      kind: "part",
      name: "CardDescription",
      spreads: { label: "<p>", href: null },
      props: {
        more: {
          type: "ReactNode",
          required: false,
          default: null,
        },
        render: renderProp,
      } satisfies ApiTable<typeof CardDescription, "p">,
    },
    {
      kind: "part",
      name: "CardAside",
      spreads: { label: "<div>", href: null },
      props: {
        actions: {
          type: "ReactNode",
          required: false,
          default: null,
        },
        render: renderProp,
      } satisfies ApiTable<typeof CardAside, "div">,
    },
    {
      kind: "part",
      name: "CardAction",
      spreads: { label: "<button>", href: null },
      props: {
        render: renderProp,
      } satisfies ApiTable<typeof CardAction, "button">,
    },
    {
      kind: "part",
      name: "CardFacts",
      spreads: { label: "<dl>", href: null },
      props: {
        layout: {
          type: '"row" | "labelled" | "bullets"',
          required: false,
          default: '"row"',
        },
        render: renderProp,
      } satisfies ApiTable<typeof CardFacts, "dl">,
    },
    {
      kind: "part",
      name: "CardFact",
      spreads: { label: "<div>", href: null },
      props: {
        label: {
          type: "string",
          required: true,
          default: null,
        },
        narrow: {
          type: '"keep" | "abbreviate" | "hide"',
          required: false,
          default: '"keep"',
        },
        icon: { ...icon },
        render: renderProp,
      } satisfies ApiTable<typeof CardFact, "div">,
    },
    {
      kind: "part",
      name: "CardMissing",
      spreads: { label: "<span>", href: null },
      props: {
        children: {
          type: "string",
          required: true,
          default: null,
        },
        render: renderProp,
      } satisfies ApiTable<typeof CardMissing, "span">,
    },
    {
      kind: "part",
      name: "CardFooter",
      spreads: { label: "<div>", href: null },
      props: {
        render: renderProp,
      } satisfies ApiTable<typeof CardFooter, "div">,
    },
  ],
}
