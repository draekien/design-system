import { Popover, PopoverContent, PopoverTrigger } from "@/components/popover.tsx"
import { px, type SourcedState, type SourcedValue, type Specification } from "../specification.ts"
import { PopoverAnatomy } from "./popover-anatomy.specifications.tsx"
import { OpenPopover, Watchers } from "./popover-open.specifications.tsx"

export const popoverStates = [
  {
    name: "Closed",
    change: "Only the trigger shows, drawn by what you render through it",
    from: ['"data-slot": "popover-trigger"'],
    Specimen: () => (
      <Popover>
        <PopoverTrigger className="min-h-6 text-sm">2 watchers</PopoverTrigger>
        <PopoverContent>
          <Watchers />
        </PopoverContent>
      </Popover>
    ),
  },
  {
    name: "Open",
    change: "Opens from 97% scale over 150ms; closes without motion",
    from: ["data-ending-style:duration-0"],
    Specimen: () => (
      <OpenPopover trigger="2 watchers">
        <Watchers />
      </OpenPopover>
    ),
  },
] as const satisfies ReadonlyArray<SourcedState>

export const popoverMeasurements = [
  {
    name: "Surface",
    cells: [
      px(240, "w-60"),
      px(12, "p-3"),
      px(10, "rounded-lg"),
      px(8, "gap-related"),
      px(4, "sideOffset = 4,"),
    ],
  },
] as const satisfies ReadonlyArray<{ name: string; cells: ReadonlyArray<SourcedValue | null> }>

const triggerDetails = [
  { label: "Element", value: "button", from: null },
  { label: "Part", value: "PopoverTrigger", from: null },
] as const

const surfaceDetails = [
  { label: "Width", value: "240px", from: "w-60" },
  { label: "Padding", value: "12px", from: "p-3" },
  { label: "Radius", value: "10px", from: "rounded-lg" },
  { label: "Fill", value: "popover", from: "bg-popover" },
  { label: "Ring", value: "1px inset", from: "ring-inset" },
  { label: "Shadow", value: "popover", from: "shadow-popover" },
  { label: "Distance from trigger", value: "4px", from: "sideOffset = 4," },
] as const

const titleDetails = [
  { label: "Text", value: "14px", from: "text-sm" },
  { label: "Weight", value: "500", from: "font-medium" },
  { label: "Part", value: "PopoverTitle", from: null },
] as const

const descriptionDetails = [
  { label: "Text", value: "12px", from: "text-xs" },
  { label: "Color", value: "muted-foreground", from: "text-muted-foreground" },
  { label: "Part", value: "PopoverDescription", from: null },
] as const

export const popoverSpecification: Specification = {
  configurations: [
    {
      setting: "Side",
      values: "`top`, `right`, `bottom` (default), `left`, `inline-start`, `inline-end`",
      unavailable: null,
    },
    { setting: "Align", values: "`start` (default), `center`, `end`", unavailable: null },
    { setting: "Distance", values: "4px (default), any `sideOffset`", unavailable: null },
    {
      setting: "Opens on",
      values: "Press (default), and hover with `openOnHover`",
      unavailable: null,
    },
    { setting: "Container", values: "`<body>` (default), any element", unavailable: null },
  ],
  anatomy: {
    Drawing: PopoverAnatomy,
    parts: [
      { name: "Trigger", details: triggerDetails },
      { name: "Surface", details: surfaceDetails },
      { name: "Title", details: titleDetails },
      { name: "Description", details: descriptionDetails },
    ],
  },
  colorColumn: "Part",
  colorParts: { border: "Ring" },
  color: [
    {
      name: "PopoverContent",
      container: "bg-popover",
      label: "text-popover-foreground",
      border: "ring-border",
    },
    { name: "PopoverDescription", container: null, label: "text-muted-foreground", border: null },
  ],
  wideStates: true,
  states: popoverStates,
  measurements: {
    heading: "Part",
    columns: ["Width", "Padding", "Radius", "Gap between parts", "Distance from trigger"],
    rows: popoverMeasurements,
  },
}
