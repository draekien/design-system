import type { Popover as BasePopover } from "@base-ui/react/popover"
import type {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/popover.tsx"
import { type ApiTable, type ComponentDocs, requireSource } from "../item-docs.ts"
import { PopoverHover } from "./popover.hover.example.tsx"
import { PopoverList } from "./popover.list.example.tsx"

export const popoverSources = import.meta.glob<string>("./popover.{list,hover}.example.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

const reference = "https://base-ui.com/react/components/popover#api-reference"

export const popoverDocs: ComponentDocs = {
  kind: "component",
  summary: [
    { term: "Content", detail: "Anything about one value or control, including other controls" },
    { term: "Opens", detail: "on press; also on hover with openOnHover" },
    { term: "Keyboard", detail: "Enter or Space opens it; Esc closes it" },
    {
      term: "Position",
      detail: "240px wide, 4px below the start of its trigger, or above when there is no room",
    },
  ],
  usage: {
    imports: `import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/popover"
import { Button } from "@/components/button"`,
    code: `<Popover>
  <PopoverTrigger render={<Button variant="filled" color="secondary" size="sm" />}>
    2 watchers
  </PopoverTrigger>
  <PopoverContent>
    <PopoverTitle>Watchers · 2</PopoverTitle>
    <PopoverDescription>Told when the record changes.</PopoverDescription>
  </PopoverContent>
</Popover>`,
    description:
      "Name the surface with PopoverTitle, or give PopoverContent an aria-label. Pass className to change its width, and p-0 ring-0 where the content is a card.",
  },
  composition: {
    name: "Popover",
    item: null,
    children: [
      { name: "PopoverTrigger", item: null, children: [] },
      {
        name: "PopoverContent",
        item: null,
        children: [
          { name: "PopoverTitle", item: null, children: [] },
          { name: "PopoverDescription", item: null, children: [] },
        ],
      },
    ],
  },
  examples: [
    {
      name: "popover-list",
      title: "Titled list",
      description: "Use for a short list behind a count or a name.",
      Preview: PopoverList,
      source: requireSource(popoverSources, "./popover.list.example.tsx"),
    },
    {
      name: "popover-hover",
      title: "Open on hover",
      description: "Use where the trigger does nothing else when pressed.",
      Preview: PopoverHover,
      source: requireSource(popoverSources, "./popover.hover.example.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "Popover",
      spreads: { label: "Base UI Popover.Root", href: reference },
      props: {} satisfies ApiTable<typeof Popover, typeof BasePopover.Root>,
    },
    {
      kind: "part",
      name: "PopoverTrigger",
      spreads: { label: "Base UI Popover.Trigger", href: reference },
      props: {} satisfies ApiTable<typeof PopoverTrigger, typeof BasePopover.Trigger>,
    },
    {
      kind: "part",
      name: "PopoverContent",
      spreads: { label: "Base UI Popover.Popup", href: reference },
      props: {
        align: { type: '"start" | "center" | "end"', required: false, default: '"start"' },
        side: {
          type: '"top" | "bottom" | "left" | "right" | "inline-start" | "inline-end"',
          required: false,
          default: '"bottom"',
        },
        sideOffset: { type: "number | OffsetFunction", required: false, default: "4" },
        collisionAvoidance: { type: "CollisionAvoidance", required: false, default: null },
        container: {
          type: "HTMLElement | ShadowRoot | RefObject<HTMLElement | ShadowRoot | null> | null",
          required: false,
          default: null,
        },
      } satisfies ApiTable<typeof PopoverContent, typeof BasePopover.Popup>,
    },
    {
      kind: "part",
      name: "PopoverTitle",
      spreads: { label: "Base UI Popover.Title", href: reference },
      props: {} satisfies ApiTable<typeof PopoverTitle, typeof BasePopover.Title>,
    },
    {
      kind: "part",
      name: "PopoverDescription",
      spreads: { label: "Base UI Popover.Description", href: reference },
      props: {} satisfies ApiTable<typeof PopoverDescription, typeof BasePopover.Description>,
    },
  ],
}
