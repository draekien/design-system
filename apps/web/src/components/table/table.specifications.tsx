import type { TableDensity, TableLayout } from "@/components/table.tsx"
import { px, type SourcedState, type SourcedValue, type Specification } from "../specification.ts"
import { TableAnatomy } from "./table-anatomy.specifications.tsx"
import { InvoiceTable } from "./table-parts.guidelines.tsx"
import {
  ExpandedRows,
  GroupRow,
  LoadingRows,
  MessageRow,
  SortedHeaders,
  StateTable,
} from "./table-states.specifications.tsx"

const layouts: Readonly<Record<TableLayout, { use: string }>> = {
  comparison: { use: "For comparing values down a column; narrow space scrolls it sideways." },
  content: { use: "For rows read one at a time; under 28rem each row is a card." },
}

const densities: Readonly<Record<TableDensity, { use: string }>> = {
  compact: { use: "For long lists, where more records in view matters." },
  default: { use: "For most tables." },
  spacious: { use: "For records read one at a time." },
}

function layoutRow(layout: TableLayout) {
  return {
    name: `layout="${layout}"`,
    use: layouts[layout].use,
    Specimen: () => <InvoiceTable layout={layout} />,
  }
}

function densityRow(density: TableDensity) {
  return {
    name: `density="${density}"`,
    use: densities[density].use,
    Specimen: () => <InvoiceTable density={density} />,
  }
}

export const tableLayoutRows = [layoutRow("comparison"), layoutRow("content")] as const

export const tableDensityRows = [
  densityRow("compact"),
  densityRow("default"),
  densityRow("spacious"),
] as const

export const tableStates = [
  {
    name: "Rest",
    change: "The checkbox and row action are hidden; a touch screen always shows them",
    from: ["invisible", "opacity-0", "pointer-coarse:visible", "pointer-coarse:opacity-100"],
    Specimen: () => <StateTable />,
  },
  {
    name: "Hover",
    change: "A treegrid row takes a tint and shows its controls; a plain row takes no tint",
    from: ["hover:[--row-tint:var(--state-hover)]", "group-hover/table-row:visible"],
    Specimen: () => <StateTable force="hover" />,
  },
  {
    name: "Focus",
    change: "A tint and a 2px inset ring on a treegrid row",
    from: ["focus-visible:[--row-ring:2px]", "focus-visible:[--row-ring-color:var(--ring)]"],
    Specimen: () => <StateTable force="focus" />,
  },
  {
    name: "Peeked",
    change: "A tint and a fainter 1px inset ring while the row's preview is open",
    from: ["data-peeked:not-focus-visible:[--row-ring:1px]"],
    Specimen: () => <StateTable peeked />,
  },
  {
    name: "Selected",
    change: "A tint and a checked box",
    from: ["aria-selected:[--row-tint:var(--state-hover)]"],
    Specimen: () => <StateTable selected />,
  },
  {
    name: "Selected and hovered",
    change: "A stronger tint",
    from: ["aria-selected:hover:[--row-tint:var(--state-active)]"],
    Specimen: () => <StateTable selected force="selectedHover" />,
  },
  {
    name: "Expanded",
    change: "The chevron points down and the child rows follow",
    from: ["group-aria-expanded/table-row:rotate-90"],
    Specimen: ExpandedRows,
  },
  {
    name: "Group row",
    change: "A compact row on a muted tint that keeps its count and sum",
    from: ["[--row-tint:color-mix(in_oklab,var(--muted)_40%,transparent)]"],
    Specimen: GroupRow,
  },
  {
    name: "Sorted",
    change: "An arrow shows the order; an unsorted header shows chevrons on hover, focus or touch",
    from: ["text-foreground", "rotate-180", "group-hover/sort:visible"],
    Specimen: SortedHeaders,
  },
  {
    name: "Loading",
    change: "Pulsing bars in a row of the same height; no pulse under reduced motion",
    from: ["motion-safe:animate-pulse"],
    Specimen: LoadingRows,
  },
  {
    name: "Message",
    change: "One message across every column, for no rows or a failed load",
    from: ["px-2", "py-6", "text-left"],
    Specimen: MessageRow,
  },
] as const satisfies ReadonlyArray<SourcedState>

const medium: SourcedValue = { value: "500", from: "font-medium" }

const cellPadding = px(8, "px-2")

const bodyText = px(14, "text-sm")

export const tableMeasurements = [
  {
    name: "compact row",
    cells: [px(36, "h-row-compact"), px(44, "pointer-coarse:h-row"), cellPadding, bodyText, null],
  },
  {
    name: "default row",
    cells: [px(44, "h-row"), px(44, "h-row"), cellPadding, bodyText, null],
  },
  {
    name: "spacious row",
    cells: [px(52, "h-row-spacious"), px(52, "h-row-spacious"), cellPadding, bodyText, null],
  },
  {
    name: "group row",
    cells: [px(36, "h-row-compact"), px(44, "pointer-coarse:h-row"), cellPadding, bodyText, null],
  },
  {
    name: "column header",
    cells: [px(36, "h-9"), null, cellPadding, px(12, "text-xs"), medium],
  },
  {
    name: "sort button",
    cells: [px(24, "min-h-6"), px(44, "pointer-coarse:min-h-11"), null, null, medium],
  },
  {
    name: "checkbox, chevron and row action",
    cells: [px(24, "size-6"), px(44, "pointer-coarse:size-11"), null, null, null],
  },
  {
    name: "content card",
    cells: [null, null, px(12, "@max-stack:p-3"), bodyText, null],
  },
] as const satisfies ReadonlyArray<{
  name: string
  cells: ReadonlyArray<SourcedValue | null>
}>

const containerDetails = [
  { label: "Width", value: "100%", from: "w-full" },
  { label: "Text", value: "14px", from: "text-sm" },
  { label: "Overflow", value: "scrolls sideways", from: "overflow-x-auto" },
] as const

const captionDetails = [
  { label: "Text", value: "14px", from: "text-sm" },
  { label: "Weight", ...medium },
  { label: "Space below", value: "8px", from: "pb-2" },
] as const

const headDetails = [
  { label: "Height", value: "36px", from: "h-9" },
  { label: "Text", value: "12px", from: "text-xs" },
  { label: "Color", value: "muted-foreground", from: "text-muted-foreground" },
  { label: "Arrow", value: "14px", from: "size-3.5" },
  { label: "Gap to arrow", value: "8px", from: "gap-related" },
] as const

const selectDetails = [
  { label: "Slot", value: "24px", from: "size-6" },
  { label: "Touch slot", value: "44px", from: "pointer-coarse:size-11" },
  { label: "Part", value: "TableRowSelect", from: null },
] as const

const nameDetails = [
  { label: "Weight", ...medium },
  { label: "Overflow", value: "truncates", from: "truncate" },
  { label: "Part", value: "TableHead with TableRowLink", from: null },
] as const

const cellDetails = [
  { label: "Side padding", value: "8px", from: "px-2" },
  { label: "Figures", value: "tabular", from: "tabular-nums" },
  { label: "Numbers", value: "right-aligned", from: "text-right" },
] as const

const actionDetails = [
  { label: "Slot", value: "24px", from: "size-6" },
  { label: "Color", value: "muted-foreground", from: "text-muted-foreground" },
  { label: "Part", value: "TableRowAction", from: null },
] as const

export const tableSpecification: Specification = {
  colorColumn: "Part",
  variants: [
    { by: "Layout", rows: tableLayoutRows },
    { by: "Density", rows: tableDensityRows },
  ],
  configurations: [
    {
      setting: "Layout",
      values: "`comparison` (default), `content`",
      unavailable: null,
    },
    {
      setting: "Density",
      values: "`compact`, `default`, `spacious`",
      unavailable: "Content cards, which take their content's height",
    },
    {
      setting: "Pinned column",
      values: "Start or end, at an offset",
      unavailable: "Content cards",
    },
    {
      setting: "Narrow column",
      values: "`keep` (default), `abbreviate`, `hide`",
      unavailable: null,
    },
    { setting: "Alignment", values: "`start` (default), `end`", unavailable: null },
    { setting: "Monospace value", values: "On, off", unavailable: "`TableHead`" },
    {
      setting: "Select all",
      values: "`TableSelectAll` in a column header",
      unavailable: "Content cards, which hide it",
    },
    {
      setting: "Row keys, selection tint and hover tint",
      values: "With `useTreegrid`",
      unavailable: "Plain tables",
    },
  ],
  anatomy: {
    Drawing: TableAnatomy,
    parts: [
      { name: "Container", details: containerDetails },
      { name: "Caption", details: captionDetails },
      { name: "Column header", details: headDetails },
      { name: "Checkbox", details: selectDetails },
      { name: "Row name", details: nameDetails },
      { name: "Cell", details: cellDetails },
      { name: "Row action", details: actionDetails },
    ],
  },
  color: [
    {
      name: "Column header",
      container: "[--row-tint:var(--muted)]",
      label: "text-muted-foreground",
      border: null,
    },
    {
      name: "Sorted column header",
      container: "[--row-tint:var(--muted)]",
      label: "text-foreground",
      border: null,
    },
    {
      name: "Hovered row",
      container: "hover:[--row-tint:var(--state-hover)]",
      label: "inherits",
      border: null,
    },
    {
      name: "Focused row",
      container: "focus-visible:[--row-tint:var(--state-hover)]",
      label: "inherits",
      border: "focus-visible:[--row-ring-color:var(--ring)]",
    },
    {
      name: "Selected row",
      container: "aria-selected:[--row-tint:var(--state-hover)]",
      label: "inherits",
      border: null,
    },
    {
      name: "Selected and hovered row",
      container: "aria-selected:hover:[--row-tint:var(--state-active)]",
      label: "inherits",
      border: null,
    },
    { name: "Cell detail", container: null, label: "text-muted-foreground", border: null },
    { name: "Card column name", container: null, label: "text-muted-foreground", border: null },
    { name: "Row message", container: null, label: "text-muted-foreground", border: null },
    {
      name: "Chevron and row action",
      container: null,
      label: "text-muted-foreground",
      border: null,
    },
  ],
  wideStates: true,
  states: tableStates,
  measurements: {
    heading: "Part",
    columns: ["Height", "Touch height", "Side padding", "Text size", "Weight"],
    rows: tableMeasurements,
  },
}
