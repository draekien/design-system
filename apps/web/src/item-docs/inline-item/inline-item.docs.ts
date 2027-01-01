import type {
  InlineItem,
  InlineItemAddon,
  InlineItemLabel,
  InlineItemMedia,
} from "@/components/inline-item.tsx"
import { type ApiTable, type ComponentDocs, renderProp, requireSource } from "../item-docs.ts"
import { InlineItemAsTrigger } from "./inline-item.as-trigger.example.tsx"
import { InlineItemInRow } from "./inline-item.in-row.example.tsx"
import { InlineItemSizes } from "./inline-item.sizes.example.tsx"
import { InlineItemState } from "./inline-item.state.example.tsx"

export const inlineItemSources = import.meta.glob<string>(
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

export const inlineItemDocs: ComponentDocs = {
  kind: "component",
  summary: [
    {
      term: "Parts",
      detail: "media, a label and an optional one-line addon, in the order written",
    },
    {
      term: "Sizes",
      detail:
        "sm for metadata under a title, md for a details list, or the surrounding text's size",
    },
    { term: "Color", detail: "the label takes the text color; icons and the addon are muted" },
    {
      term: "Opening",
      detail: "a link or trigger through render; it looks like plain text at rest",
    },
    {
      term: "Narrow",
      detail: "the addon truncates before the label and the media keeps its size",
    },
    { term: "Screen readers", detail: "media is hidden unless it has a label" },
  ],
  usage: {
    imports: `import { InlineItem, InlineItemLabel, InlineItemMedia } from "@/components/inline-item"`,
    code: `<InlineItem size="md" render={<a href={workspace.url} />}>
  <InlineItemMedia>
    <FolderIcon />
  </InlineItemMedia>
  <InlineItemLabel>Legal</InlineItemLabel>
  <InlineItemMedia label=", restricted">
    <LockIcon />
  </InlineItemMedia>
</InlineItem>`,
    description:
      "Write the parts in the order they are drawn. Label media that adds meaning. Render the item as a trigger or link to open something.",
  },
  composition: {
    name: "InlineItem",
    item: null,
    children: [
      { name: "InlineItemMedia", item: null, children: [] },
      { name: "AvatarGroup", item: "avatar", children: [] },
      { name: "InlineItemLabel", item: null, children: [] },
      { name: "InlineItemAddon", item: null, children: [] },
    ],
  },
  examples: [
    {
      name: "inline-item-sizes",
      title: "Sizes",
      description: "Use sm under a title and md in a details list.",
      Preview: InlineItemSizes,
      source: requireSource(inlineItemSources, "./inline-item.sizes.example.tsx"),
    },
    {
      name: "inline-item-as-trigger",
      title: "Trigger",
      description: "Use when a fact opens a picker to change its value.",
      Preview: InlineItemAsTrigger,
      source: requireSource(inlineItemSources, "./inline-item.as-trigger.example.tsx"),
    },
    {
      name: "inline-item-state",
      title: "State dot",
      description: "Use for a record's state, with an empty, half or full dot.",
      Preview: InlineItemState,
      source: requireSource(inlineItemSources, "./inline-item.state.example.tsx"),
    },
    {
      name: "inline-item-in-row",
      title: "In a list row",
      description: "Use when a list row shows the state as a dot alone.",
      Preview: InlineItemInRow,
      source: requireSource(inlineItemSources, "./inline-item.in-row.example.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "InlineItem",
      spreads: span,
      props: {
        size: {
          type: '"sm" | "md"',
          required: false,
          default: null,
        },
        render: renderProp,
      } satisfies ApiTable<typeof InlineItem, "span">,
    },
    {
      kind: "part",
      name: "InlineItemMedia",
      spreads: span,
      props: {
        label: {
          type: "string",
          required: false,
          default: null,
        },
        render: renderProp,
      } satisfies ApiTable<typeof InlineItemMedia, "span">,
    },
    {
      kind: "part",
      name: "InlineItemLabel",
      spreads: span,
      props: {
        render: renderProp,
      } satisfies ApiTable<typeof InlineItemLabel, "span">,
    },
    {
      kind: "part",
      name: "InlineItemAddon",
      spreads: span,
      props: {
        render: renderProp,
      } satisfies ApiTable<typeof InlineItemAddon, "span">,
    },
  ],
}
