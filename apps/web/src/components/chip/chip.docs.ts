import type {
  Chip,
  ChipAction,
  ChipMedia,
  ChipMore,
  ChipName,
  ChipSegment,
} from "@/components/chip.tsx"
import type { PreviewCardTrigger } from "@/components/preview-card.tsx"
import { type ApiTable, type ComponentDocs, requireSource } from "../item-docs.ts"
import { ChipBadge } from "./chip-badge.tsx"
import { ChipFilter } from "./chip-filter.tsx"
import { ChipInput } from "./chip-input.tsx"
import { ChipLabels } from "./chip-labels.tsx"
import { ChipMediaExample } from "./chip-media.tsx"
import { ChipRemovable } from "./chip-removable.tsx"
import { ChipToggle } from "./chip-toggle.tsx"

export const chipSources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const chipDocs: ComponentDocs = {
  kind: "component",
  usage: {
    imports: `import { Chip, ChipMore, ChipName } from "@/components/chip"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card"`,
    code: `<span className="flex items-center gap-related">
  <span className="sr-only">Labels:</span>
  <PreviewCard>
    <PreviewCardTrigger className="rounded-full">
      <Chip>
        <ChipName>Security</ChipName>
      </Chip>
    </PreviewCardTrigger>
    <PreviewCardContent>…what the label marks…</PreviewCardContent>
  </PreviewCard>
  <ChipMore values={["Audit", "Compliance"]} noun={{ one: "label", other: "labels" }} />
</span>`,
    description:
      "One chip per value, gap-related apart. Draw at most two chips, then a ChipMore holding the rest. Every chip shows its word; never a colour alone.",
  },
  composition: {
    name: "Chip",
    item: null,
    children: [
      { name: "ChipMedia", item: null, children: [] },
      { name: "ChipName", item: null, children: [] },
      { name: "ChipSegment", item: null, children: [] },
      { name: "ChipAction", item: null, children: [] },
    ],
  },
  examples: [
    {
      name: "chip-labels",
      title: "Labels",
      description: "Two labels, then +2 whose hover card draws the other two as chips.",
      Preview: ChipLabels,
      source: requireSource(chipSources, "./chip-labels.tsx"),
    },
    {
      name: "chip-media",
      title: "Icon and avatar",
      description: "A muted icon before a label's name, and an avatar before a person's name.",
      Preview: ChipMediaExample,
      source: requireSource(chipSources, "./chip-media.tsx"),
    },
    {
      name: "chip-removable",
      title: "Removable",
      description:
        "While relabelling, each chip ends in a remove button; focus moves to the next chip's button. On a touch screen, rows sit 20px apart so remove buttons' hit areas do not overlap.",
      Preview: ChipRemovable,
      source: requireSource(chipSources, "./chip-removable.tsx"),
    },
    {
      name: "chip-input",
      title: "Input",
      description:
        "Badge chips in a Base UI Combobox: render each Combobox.Chip as a Chip and each Combobox.ChipRemove as a ChipAction named Remove and the label. Backspace in the empty input removes the last label, and the left arrow moves to the labels; the line under the field says so while it has focus.",
      Preview: ChipInput,
      source: requireSource(chipSources, "./chip-input.tsx"),
    },
    {
      name: "chip-filter",
      title: "Filter",
      description:
        "A badge chip naming its property, then a ChipSegment for the operator, drawn as a symbol named in a tooltip, and one for the value, each opening a menu, then a ChipAction that clears the filter. The chip draws a 3:1 edge and a divider before each part you can press.",
      Preview: ChipFilter,
      source: requireSource(chipSources, "./chip-filter.tsx"),
    },
    {
      name: "chip-toggle",
      title: "Toggle",
      description:
        "Render a badge chip as a Base UI Toggle in a ToggleGroup with multiple, one per choice that is on or off, such as each property a row shows. A pressed chip draws an Ink edge, word and eye; an unpressed one a 3:1 edge, Muted Ink and a struck-through eye.",
      Preview: ChipToggle,
      source: requireSource(chipSources, "./chip-toggle.tsx"),
    },
    {
      name: "chip-badge",
      title: "Badge",
      description:
        'shape="badge" gives a chip 6px corners, such as beside square controls in a toolbar; pass the same shape to ChipMore.',
      Preview: ChipBadge,
      source: requireSource(chipSources, "./chip-badge.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "Chip",
      description:
        "One value of a property that holds several: a 24px pill with a 1px edge. It has no role of its own.",
      spreads: { label: "<span>", href: null },
      props: {
        render: {
          type: "ReactElement | ((props, state) => ReactElement)",
          required: false,
          default: null,
          description: "The element to render, such as a Popover.Trigger.",
        },
        shape: {
          type: '"pill" | "badge"',
          required: false,
          default: '"pill"',
          description: "Round ends, or 6px corners; a ChipAction inside follows it.",
        },
      } satisfies ApiTable<typeof Chip, "span">,
    },
    {
      kind: "part",
      name: "ChipName",
      description: "The value in words. It truncates when the chip is narrower than its text.",
      spreads: { label: "<span>", href: null },
      props: {} satisfies ApiTable<typeof ChipName, "span">,
    },
    {
      kind: "part",
      name: "ChipMedia",
      description:
        "One muted 14px icon, or a 16px Avatar, before the name. Hidden from screen readers.",
      spreads: { label: "<span>", href: null },
      props: {} satisfies ApiTable<typeof ChipMedia, "span">,
    },
    {
      kind: "part",
      name: "ChipAction",
      description:
        "A 22px icon button after the name, an × unless given another icon, with a 24px hit area. Never inside a chip that is a button or link.",
      spreads: { label: "<button>", href: null },
      props: {
        label: {
          type: "string",
          required: true,
          default: null,
          description: "The action and its value, such as 'Remove Security'; its name and tooltip.",
        },
      } satisfies ApiTable<typeof ChipAction, "button">,
    },
    {
      kind: "part",
      name: "ChipSegment",
      description:
        'One part of a filter chip that opens a choice, such as its operator or value: a 22px button after a 1px divider with a 24px hit area. Render it as a trigger; give its chip role="group" and an aria-label. Given a label, it draws a symbol such as ∪ and shows the label in a tooltip.',
      spreads: { label: "<button>", href: null },
      props: {
        label: {
          type: "string",
          required: false,
          default: null,
          description:
            'The choice in words, such as "includes any of", when the segment draws a symbol such as ∪; read by screen readers and shown in a tooltip.',
        },
      } satisfies ApiTable<typeof ChipSegment, "button">,
    },
    {
      kind: "part",
      name: "ChipMore",
      description:
        "The chip that ends a run in place of the values it does not draw: +N, read by screen readers as the count and the values, with a hover card that draws each as a chip. Draws nothing when values is empty.",
      spreads: { label: "PreviewCardTrigger", href: null },
      props: {
        values: {
          type: "ReadonlyArray<string>",
          required: true,
          default: null,
          description: "The values the run does not draw as chips.",
        },
        noun: {
          type: "{ one: string; other: string }",
          required: true,
          default: null,
          description:
            "The property's noun in each plural form, such as { one: 'label', other: 'labels' }.",
        },
        shape: {
          type: '"pill" | "badge"',
          required: false,
          default: '"pill"',
          description: "The shape of the run it ends; its chips take it.",
        },
      } satisfies ApiTable<typeof ChipMore, typeof PreviewCardTrigger>,
    },
  ],
}
