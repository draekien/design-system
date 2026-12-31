import type { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card"
import type {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from "@/components/preview-card.tsx"
import { type ApiTable, type ComponentDocs, requireSource } from "../item-docs.ts"
import { PreviewCardLink } from "./preview-card.link.example.tsx"
import { PreviewCardPlacement } from "./preview-card.placement.example.tsx"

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

const reference = "https://base-ui.com/react/components/preview-card#api-reference"

export const previewCardDocs: ComponentDocs = {
  kind: "component",
  summary: [
    { term: "Content", detail: "Card parts about one value already on screen; links only" },
    { term: "Opens", detail: "300ms after hover, and closes when the pointer leaves" },
    { term: "Keyboard", detail: "off by default; tabIndex={0} opens it on focus" },
    { term: "Touch", detail: "a tap does not open it" },
    { term: "Position", detail: "240px wide, 4px below the start of its trigger" },
    {
      term: "Elsewhere",
      detail: "in a row, every field in it also appears in peek and on the item's page",
    },
  ],
  usage: {
    imports: `import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from "@/components/preview-card"
import { CardDescription, CardName, CardSubject } from "@/components/card"
import { Entity, EntityMedia, EntityName } from "@/components/entity"`,
    code: `<PreviewCard>
  <PreviewCardTrigger className="min-w-0 justify-start">
    <Entity>
      <EntityMedia>MO</EntityMedia>
      <EntityName>Mira Okafor</EntityName>
    </Entity>
  </PreviewCardTrigger>
  <PreviewCardContent>
    <CardSubject>
      <CardName>Mira Okafor</CardName>
      <CardDescription>Record owner · Security</CardDescription>
    </CardSubject>
  </PreviewCardContent>
</PreviewCard>`,
    description:
      "In a row, where the trigger takes no focus, keep every field in the card in peek and on the item's page. Where a surface has no peek or link to these fields, such as a standalone value, pass tabIndex={0}, and focus opens the card.",
  },
  composition: {
    name: "PreviewCard",
    item: null,
    children: [
      { name: "PreviewCardTrigger", item: null, children: [] },
      { name: "PreviewCardContent", item: null, children: [] },
    ],
  },
  examples: [
    {
      name: "preview-card-link",
      title: "Link in the card",
      description: "Use when the card should lead to the entity's own page.",
      Preview: PreviewCardLink,
      source: requireSource(sources, "./preview-card.link.example.tsx"),
    },
    {
      name: "preview-card-placement",
      title: "Placement",
      description: "Use when the default placement would cover nearby content.",
      Preview: PreviewCardPlacement,
      source: requireSource(sources, "./preview-card.placement.example.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "PreviewCard",
      spreads: { label: "Base UI PreviewCard.Root", href: reference },
      props: {} satisfies ApiTable<typeof PreviewCard, typeof BasePreviewCard.Root>,
    },
    {
      kind: "part",
      name: "PreviewCardTrigger",
      spreads: { label: "Base UI PreviewCard.Trigger", href: reference },
      props: {} satisfies ApiTable<typeof PreviewCardTrigger, typeof BasePreviewCard.Trigger>,
    },
    {
      kind: "part",
      name: "PreviewCardContent",
      spreads: { label: "Base UI PreviewCard.Popup", href: reference },
      props: {
        align: {
          type: '"start" | "center" | "end"',
          required: false,
          default: '"start"',
        },
        side: {
          type: '"top" | "bottom" | "left" | "right" | "inline-start" | "inline-end"',
          required: false,
          default: '"bottom"',
        },
        sideOffset: {
          type: "number | OffsetFunction",
          required: false,
          default: "4",
        },
        collisionAvoidance: {
          type: "CollisionAvoidance",
          required: false,
          default: null,
        },
        container: {
          type: "HTMLElement | ShadowRoot | RefObject<HTMLElement | ShadowRoot | null> | null",
          required: false,
          default: null,
        },
      } satisfies ApiTable<typeof PreviewCardContent, typeof BasePreviewCard.Popup>,
    },
  ],
}
