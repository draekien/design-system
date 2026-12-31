import type {
  Chip,
  ChipAction,
  ChipMedia,
  ChipMore,
  ChipName,
  ChipSegment,
} from "@/components/chip.tsx"
import type { PreviewCardTrigger } from "@/components/preview-card.tsx"
import {
  type ApiTable,
  type ComponentDocs,
  labelProp,
  renderProp,
  requireSource,
  shortcutProp,
} from "../item-docs.ts"
import { ChipBadge } from "./chip.badge.example.tsx"
import { ChipFilter } from "./chip.filter.example.tsx"
import { ChipInput } from "./chip.input.example.tsx"
import { ChipLabels } from "./chip.labels.example.tsx"
import { ChipMediaExample } from "./chip.media.example.tsx"
import { ChipRemovable } from "./chip.removable.example.tsx"
import { ChipToggle } from "./chip.toggle.example.tsx"

export const chipSources = import.meta.glob<string>(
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

export const chipDocs: ComponentDocs = {
  kind: "component",
  summary: [
    { term: "Two shapes", detail: "pill (the default) and badge" },
    { term: "Parts", detail: "ChipName, ChipMedia, ChipSegment and ChipAction" },
    { term: "Overflow", detail: "ChipMore counts the values a run does not draw" },
    { term: "Toggle", detail: "a badge chip rendered as a Base UI Toggle" },
    { term: "Filter", detail: "ChipSegment parts for the operator and value" },
    { term: "Size", detail: "24px high; a long name truncates" },
  ],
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
      "End a run of chips with a ChipMore for the rest. Every chip shows its word, never a color alone.",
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
      description: "Use when a record has more values than fit in a row.",
      Preview: ChipLabels,
      source: requireSource(chipSources, "./chip.labels.example.tsx"),
    },
    {
      name: "chip-media",
      title: "Icon and avatar",
      description: "Use when a value needs an icon or a person's avatar before its name.",
      Preview: ChipMediaExample,
      source: requireSource(chipSources, "./chip.media.example.tsx"),
    },
    {
      name: "chip-removable",
      title: "Removable",
      description: "Use when a record's labels must be edited in place.",
      Preview: ChipRemovable,
      source: requireSource(chipSources, "./chip.removable.example.tsx"),
    },
    {
      name: "chip-input",
      title: "Input",
      description: "Use when labels are picked and removed in a Base UI Combobox.",
      Preview: ChipInput,
      source: requireSource(chipSources, "./chip.input.example.tsx"),
    },
    {
      name: "chip-filter",
      title: "Filter",
      description: "Use when a filter's operator and value are each chosen from a menu.",
      Preview: ChipFilter,
      source: requireSource(chipSources, "./chip.filter.example.tsx"),
    },
    {
      name: "chip-toggle",
      title: "Toggle",
      description: "Use when each choice is on or off, such as which properties a row shows.",
      Preview: ChipToggle,
      source: requireSource(chipSources, "./chip.toggle.example.tsx"),
    },
    {
      name: "chip-badge",
      title: "Badge",
      description: "Use when chips sit beside square controls, such as buttons in a toolbar.",
      Preview: ChipBadge,
      source: requireSource(chipSources, "./chip.badge.example.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "Chip",
      spreads: { label: "<span>", href: null },
      props: {
        render: renderProp,
        shape: {
          type: '"pill" | "badge"',
          required: false,
          default: '"pill"',
        },
      } satisfies ApiTable<typeof Chip, "span">,
    },
    {
      kind: "part",
      name: "ChipName",
      spreads: { label: "<span>", href: null },
      props: {
        render: renderProp,
      } satisfies ApiTable<typeof ChipName, "span">,
    },
    {
      kind: "part",
      name: "ChipMedia",
      spreads: { label: "<span>", href: null },
      props: {
        render: renderProp,
      } satisfies ApiTable<typeof ChipMedia, "span">,
    },
    {
      kind: "part",
      name: "ChipAction",
      spreads: { label: "<button>", href: null },
      props: {
        label: labelProp,
        shortcut: shortcutProp,
        render: renderProp,
      } satisfies ApiTable<typeof ChipAction, "button">,
    },
    {
      kind: "part",
      name: "ChipSegment",
      spreads: { label: "<button>", href: null },
      props: {
        label: {
          type: "string",
          required: false,
          default: null,
        },
        shortcut: shortcutProp,
        render: renderProp,
      } satisfies ApiTable<typeof ChipSegment, "button">,
    },
    {
      kind: "part",
      name: "ChipMore",
      spreads: { label: "PreviewCardTrigger", href: null },
      props: {
        values: {
          type: "ReadonlyArray<string>",
          required: true,
          default: null,
        },
        noun: {
          type: "{ one: string; other: string }",
          required: true,
          default: null,
        },
        shape: {
          type: '"pill" | "badge"',
          required: false,
          default: '"pill"',
        },
      } satisfies ApiTable<typeof ChipMore, typeof PreviewCardTrigger>,
    },
  ],
}
