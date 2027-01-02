import type { Toggle as BaseToggle } from "@base-ui/react/toggle"
import type { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group"
import type {
  ToggleGroup,
  ToggleGroupItem,
  ToggleGroupItemLabel,
  ToggleGroupItemMedia,
} from "@/components/toggle-group.tsx"
import { type ApiTable, type ComponentDocs, requireSource } from "../item-docs.ts"
import { ToggleGroupDisplay } from "./toggle-group.display.example.tsx"
import { ToggleGroupFormatting } from "./toggle-group.formatting.example.tsx"
import { ToggleGroupLayouts } from "./toggle-group.layouts.example.tsx"
import { ToggleGroupVertical } from "./toggle-group.vertical.example.tsx"

export const toggleGroupSources = import.meta.glob<string>("./*.example.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

const itemParts: ComponentDocs["composition"]["children"] = [
  { name: "ToggleGroupItemMedia", item: null, children: [] },
  { name: "ToggleGroupItemLabel", item: null, children: [] },
]

export const toggleGroupDocs: ComponentDocs = {
  kind: "component",
  summary: [
    { term: "Holds", detail: "related toggles that change behaviour or a setting" },
    { term: "Choice", detail: "one on at a time, or several with multiple" },
    { term: "Layout", detail: "separated (the default) or joined" },
    { term: "Look", detail: "outline (the default) or ghost, sm or md, set on the group" },
    { term: "Nesting", detail: "a group inside a group keeps its own choice" },
    { term: "Keyboard", detail: "each group is one tab stop; arrow keys move inside it" },
  ],
  usage: {
    imports: `import { ToggleGroup, ToggleGroupItem } from "@/components/toggle-group"`,
    code: `<ToggleGroup multiple aria-label="Text formatting" onValueChange={setMarks}>
  <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
  <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
  <ToggleGroup aria-label="Alignment">
    <ToggleGroupItem value="left">Left</ToggleGroupItem>
    <ToggleGroupItem value="right">Right</ToggleGroupItem>
  </ToggleGroup>
</ToggleGroup>`,
    description:
      "Use for related behaviour or settings, never to change which content a view shows. Name every group, nested ones included. Set multiple when several can be on together. Give an icon alone an aria-label and a Tooltip.",
  },
  composition: {
    name: "ToggleGroup",
    item: null,
    children: [
      { name: "ToggleGroupItem", item: null, children: itemParts },
      {
        name: "ToggleGroup",
        item: null,
        children: [{ name: "ToggleGroupItem", item: null, children: itemParts }],
      },
    ],
  },
  examples: [
    {
      name: "toggle-group-formatting",
      title: "Formatting actions",
      description: "Use a nested group for a choice of one beside actions that combine.",
      Preview: ToggleGroupFormatting,
      source: requireSource(toggleGroupSources, "./toggle-group.formatting.example.tsx"),
    },
    {
      name: "toggle-group-display",
      title: "Display options",
      description: "Use for settings that turn properties on each row on and off.",
      Preview: ToggleGroupDisplay,
      source: requireSource(toggleGroupSources, "./toggle-group.display.example.tsx"),
    },
    {
      name: "toggle-group-layouts",
      title: "Layouts and sizes",
      description: "Use to pick a layout, variant and size for a group.",
      Preview: ToggleGroupLayouts,
      source: requireSource(toggleGroupSources, "./toggle-group.layouts.example.tsx"),
    },
    {
      name: "toggle-group-vertical",
      title: "Vertical and disabled",
      description: "Use a column where the names are long or the space is narrow.",
      Preview: ToggleGroupVertical,
      source: requireSource(toggleGroupSources, "./toggle-group.vertical.example.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "ToggleGroup",
      spreads: {
        label: "Base UI ToggleGroup",
        href: "https://base-ui.com/react/components/toggle-group#api-reference",
      },
      props: {
        variant: { type: '"outline" | "ghost"', required: false, default: '"outline"' },
        size: { type: '"sm" | "md"', required: false, default: '"md"' },
        layout: { type: '"separated" | "joined"', required: false, default: '"separated"' },
        className: { type: "string", required: false, default: null },
      } satisfies ApiTable<typeof ToggleGroup, typeof BaseToggleGroup>,
    },
    {
      kind: "part",
      name: "ToggleGroupItem",
      spreads: {
        label: "Base UI Toggle",
        href: "https://base-ui.com/react/components/toggle#api-reference",
      },
      props: {
        value: { type: "string", required: true, default: null },
        className: { type: "string", required: false, default: null },
      } satisfies ApiTable<typeof ToggleGroupItem, typeof BaseToggle>,
    },
    {
      kind: "part",
      name: "ToggleGroupItemMedia",
      spreads: { label: "<span>", href: null },
      props: {
        render: { type: "ReactElement | function", required: false, default: null },
      } satisfies ApiTable<typeof ToggleGroupItemMedia, "span">,
    },
    {
      kind: "part",
      name: "ToggleGroupItemLabel",
      spreads: { label: "<span>", href: null },
      props: {
        render: { type: "ReactElement | function", required: false, default: null },
      } satisfies ApiTable<typeof ToggleGroupItemLabel, "span">,
    },
  ],
}
