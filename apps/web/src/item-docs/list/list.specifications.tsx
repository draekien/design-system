import {
  ListRowFact,
  ListRowLink,
  ListRowLoading,
  ListRowName,
  ListRowPeek,
  ListRowSelect,
  ListRowSubject,
} from "@/components/list.tsx"
import { cn } from "@/lib/cn.ts"
import { px, type SourcedState, type SourcedValue, type Specification } from "../specification.ts"
import { revealed } from "./list-data.specifications.tsx"
import { Group } from "./list-groups.specifications.tsx"
import { Frame, Money } from "./list-parts.specifications.tsx"
import {
  DefaultMedia,
  IconMedia,
  ListAnatomy,
  Missing,
  Narrow,
  StateRow,
} from "./list-specimens.specifications.tsx"

const touch = px(44, "pointer-coarse:size-11")

const body = px(14, "text-sm")

const medium: SourcedValue = { value: "500", from: "font-medium" }

export const listMeasurements = [
  { name: "Row", slot: "list-row", cells: [px(44, "min-h-11"), null, null, null, null, null] },
  {
    name: "Checkbox slot",
    slot: "list-row-select",
    cells: [px(24, "size-6"), null, null, touch, null, null],
  },
  {
    name: "Media",
    slot: "list-row-media",
    cells: [px(24, "size-6"), null, null, null, null, null],
  },
  {
    name: "ID",
    slot: "list-row-id",
    cells: [
      null,
      px(64, "min-w-list-id-min"),
      px(96, "max-w-list-id-max"),
      null,
      px(12, "text-xs"),
      null,
    ],
  },
  {
    name: "Name",
    slot: "list-row-name",
    cells: [
      null,
      px(96, "min-w-list-name-min"),
      px(320, "max-w-list-name-max"),
      null,
      body,
      medium,
    ],
  },
  {
    name: "Description",
    slot: "list-row-description",
    cells: [null, null, null, null, body, null],
  },
  {
    name: "Fact",
    slot: "list-row-fact",
    cells: [null, px(32, "min-w-list-fact-min"), px(192, "max-w-list-fact-max"), null, body, null],
  },
  {
    name: "Peek button",
    slot: "list-row-peek",
    cells: [px(24, "size-6"), null, null, touch, null, null],
  },
  { name: "Action", slot: "button", cells: [px(24, "size-6"), null, null, touch, null, null] },
  {
    name: "Group header",
    slot: "list-group-header",
    cells: [px(44, "min-h-11"), null, null, null, null, null],
  },
  {
    name: "Group name",
    slot: "list-group-name",
    cells: [null, null, null, null, body, medium],
  },
  {
    name: "Add button",
    slot: "list-group-add",
    cells: [px(24, "size-6"), null, null, touch, null, null],
  },
] as const satisfies ReadonlyArray<{
  name: string
  slot: string
  cells: ReadonlyArray<SourcedValue | null>
}>

const hovered = cn("bg-state-hover", revealed)

const focused = cn("bg-state-hover inset-ring inset-ring-ring/40", revealed)

export const listStates = [
  {
    name: "Rest",
    change: "No fill and no line; the checkbox, peek button and action are not drawn",
    from: ["invisible", "opacity-0"],
    Specimen: () => <StateRow />,
  },
  {
    name: "Hover",
    change: "A 4% tint; the row's controls appear",
    from: ["hover:bg-state-hover", "group-hover/list-row:visible"],
    Specimen: () => <StateRow className={hovered} />,
  },
  {
    name: "Selected",
    change: "A 4% tint and a checked box that stays drawn",
    from: ["data-[selected]:bg-state-hover", "has-data-checked:visible"],
    Specimen: () => <StateRow selected />,
  },
  {
    name: "Selected, hovered",
    change: "A 7% tint",
    from: ["data-[selected]:hover:bg-state-active"],
    Specimen: () => (
      <StateRow selected className={cn("data-[selected]:bg-state-active", revealed)} />
    ),
  },
  {
    name: "Focus",
    change: "A 4% tint and a 1px inset ring at 40%; a group header draws the same",
    from: [
      "has-[[data-slot=list-row-link]:focus-visible]:bg-state-hover",
      "has-[[data-slot=list-row-link]:focus-visible]:inset-ring-ring/40",
    ],
    Specimen: () => <StateRow className={focused} />,
  },
  {
    name: "Peek open",
    change: "The focus tint and ring stay on the row while its preview is open",
    from: ["data-peeked:bg-state-hover", "data-peeked:inset-ring-ring/40"],
    Specimen: () => <StateRow peeked />,
  },
  {
    name: "Group collapsed",
    change: "The chevron points along the row; the name and count stay",
    from: ["rotate-90"],
    Specimen: () => (
      <Frame label="Invoices by state">
        <Group name="Paid" fill="full" expanded={false} records={[["INV-2041", "Harbour Print"]]} />
      </Frame>
    ),
  },
  {
    name: "Loading",
    change: "Pulsing bars; no pulse under reduced motion",
    from: ["motion-safe:animate-pulse"],
    Specimen: () => (
      <Frame>
        <ListRowLoading>
          <ListRowSelect label="Select" />
          <ListRowLink>
            <ListRowSubject>
              <ListRowName>Harbour Print</ListRowName>
            </ListRowSubject>
            <ListRowFact>
              <Money value={840} />
            </ListRowFact>
          </ListRowLink>
          <ListRowPeek label="Peek" />
        </ListRowLoading>
      </Frame>
    ),
  },
] as const satisfies ReadonlyArray<SourcedState>

const rowDetails = [
  { label: "Height", value: "44px", from: "min-h-11" },
  { label: "Side padding", value: "8px", from: "px-2" },
  { label: "Radius", value: "6px", from: "rounded-sm" },
  { label: "Hover fill", value: "state-hover", from: "hover:bg-state-hover" },
] as const

const selectDetails = [
  { label: "Slot", value: "24px", from: "size-6" },
  { label: "Touch size", value: "44px", from: "pointer-coarse:size-11" },
  { label: "Part", value: "ListRowSelect", from: null },
] as const

const mediaDetails = [
  { label: "Size", value: "24px", from: "size-6" },
  { label: "Gap after", value: "8px", from: "mr-related" },
  { label: "Part", value: "ListRowMedia", from: null },
] as const

const idDetails = [
  { label: "Width", value: "64 to 96px", from: "min-w-list-id-min max-w-list-id-max" },
  { label: "Text", value: "12px", from: "text-xs" },
  { label: "Color", value: "muted-foreground", from: "text-muted-foreground" },
  { label: "Part", value: "ListRowId", from: null },
] as const

const nameDetails = [
  { label: "Width", value: "96 to 320px", from: "min-w-list-name-min max-w-list-name-max" },
  { label: "Text", value: "14px", from: "text-sm" },
  { label: "Weight", value: "500", from: "font-medium" },
  { label: "Part", value: "ListRowName", from: null },
] as const

const factDetails = [
  { label: "Width", value: "32 to 192px", from: "min-w-list-fact-min max-w-list-fact-max" },
  { label: "Text", value: "14px", from: "text-sm" },
  { label: "Part", value: "ListRowFact", from: null },
] as const

const peekDetails = [
  { label: "Size", value: "24px", from: "size-6" },
  { label: "Gap before", value: "4px", from: "ml-1" },
  { label: "Color", value: "muted-foreground", from: "text-muted-foreground" },
  { label: "Part", value: "ListRowPeek", from: null },
] as const

const actionDetails = [
  { label: "Size", value: "24px", from: "size-6" },
  { label: "Gap before", value: "8px", from: "ms-related" },
  { label: "Touch size", value: "44px", from: "pointer-coarse:size-11" },
  { label: "Part", value: "ListRowAction", from: null },
] as const

export const listSpecification: Specification = {
  colorColumn: "Part",
  colorParts: { container: "Fill", label: "Text or icon", border: "Edge" },
  variants: [
    {
      by: "Media",
      rows: [
        {
          name: 'variant="default"',
          use: "An inline item or entity drawn as its picture, with its name read by screen readers.",
          Specimen: DefaultMedia,
        },
        {
          name: 'variant="icon"',
          use: "One icon for the kind of record, named by label.",
          Specimen: IconMedia,
        },
      ],
    },
    {
      by: "Missing",
      rows: [
        {
          name: 'missing="unavailable"',
          use: "A fact that failed to load.",
          Specimen: () => <Missing missing="unavailable" />,
        },
        {
          name: 'missing="hidden"',
          use: "A fact the viewer's role cannot see.",
          Specimen: () => <Missing missing="hidden" />,
        },
      ],
    },
    {
      by: "Narrow",
      rows: [
        {
          name: 'narrow="keep"',
          use: "A value people need at every width; the default.",
          Specimen: () => <Narrow narrow="keep" />,
        },
        {
          name: 'narrow="abbreviate"',
          use: "A value with a short form, used when the list is under 768px wide.",
          Specimen: () => <Narrow narrow="abbreviate" />,
        },
        {
          name: 'narrow="hide"',
          use: "A value that peek and the record's page also hold, removed under 640px.",
          Specimen: () => <Narrow narrow="hide" />,
        },
      ],
    },
  ],
  configurations: [
    { setting: "Selection", values: "`ListRowSelect` on each row", unavailable: null },
    { setting: "Peek", values: "`ListRowPeek` and one `ListPeek`", unavailable: "Group headers" },
    { setting: "Action", values: "One `ListRowAction`", unavailable: "Group headers" },
    { setting: "Media", values: "State dot, entity or icon", unavailable: null },
    { setting: "Facts", values: "None to eight `ListRowFact`s", unavailable: "Group headers" },
    { setting: "Groups", values: "Expanded, collapsed", unavailable: "Inside another group" },
    {
      setting: "Add",
      values: "`ListGroupAdd` in a group header",
      unavailable: "Ungrouped lists",
    },
    { setting: "Loading", values: "`ListRowLoading`", unavailable: null },
  ],
  anatomy: {
    Drawing: ListAnatomy,
    parts: [
      { name: "Row", details: rowDetails },
      { name: "Checkbox", details: selectDetails },
      { name: "Media", details: mediaDetails },
      { name: "ID", details: idDetails },
      { name: "Name", details: nameDetails },
      { name: "Fact", details: factDetails },
      { name: "Peek button", details: peekDetails },
      { name: "Action", details: actionDetails },
    ],
  },
  color: [
    { name: "Name and facts", container: null, label: "inherits", border: null },
    {
      name: "ID, description and missing fact",
      container: null,
      label: "text-muted-foreground",
      border: null,
    },
    {
      name: "Peek button, add button and action",
      container: null,
      label: "text-muted-foreground",
      border: null,
    },
    { name: "Hovered row", container: "hover:bg-state-hover", label: "inherits", border: null },
    {
      name: "Selected row",
      container: "data-[selected]:bg-state-hover",
      label: "inherits",
      border: null,
    },
    {
      name: "Selected row, hovered",
      container: "data-[selected]:hover:bg-state-active",
      label: "inherits",
      border: null,
    },
    {
      name: "Row with its link focused",
      container: "has-[[data-slot=list-row-link]:focus-visible]:bg-state-hover",
      label: "inherits",
      border: "has-[[data-slot=list-row-link]:focus-visible]:inset-ring-ring/40",
    },
    { name: "Group header", container: "bg-background", label: "inherits", border: null },
    {
      name: "Peek card",
      container: "bg-popover",
      label: "text-popover-foreground",
      border: null,
    },
    { name: "Loading bar", container: "bg-muted", label: null, border: null },
  ],
  wideStates: true,
  states: listStates,
  measurements: {
    heading: "Part",
    columns: ["Size", "Min width", "Max width", "Touch size", "Text size", "Weight"],
    rows: listMeasurements,
  },
}
