import type { SourcedState, SourcedValue, Specification } from "../specification.ts"
import { MeterAnatomy, Paid } from "./meter-parts.specifications.tsx"

export const barDroppedClass = "**:data-[abbreviation=long]:sr-only"

export const meterStates = [
  {
    name: "Empty",
    change: "At `min`, the track has no fill",
    from: ["bg-muted"],
    Specimen: () => <Paid value={0} />,
  },
  {
    name: "Part filled",
    change: "The fill takes the value's share of the range",
    from: ["bg-foreground/70"],
    Specimen: () => <Paid />,
  },
  {
    name: "Full",
    change: "At `max` or above, the fill covers the track",
    from: ["h-full rounded-full"],
    Specimen: () => <Paid value={1} />,
  },
  {
    name: "Bar dropped",
    change: "In an abbreviated list, table or card fact, only the value is drawn",
    from: ['data-abbreviation="long"'],
    Specimen: () => <Paid className={barDroppedClass} />,
  },
] as const satisfies ReadonlyArray<SourcedState>

const gap: SourcedValue = { value: "8px", from: "gap-related" }
const trackWidth: SourcedValue = { value: "64px", from: "w-16" }
const trackHeight: SourcedValue = { value: "6px", from: "h-1.5" }
const valueWidth: SourcedValue = { value: "at least 5ch", from: "min-w-(--meter-value-min)" }
const textSize: SourcedValue = { value: "12px", from: "text-xs" }

export const meterSpecification: Specification = {
  colorColumn: "Component",
  colorParts: { container: "Track", label: "Fill", border: "Value" },
  configurations: [
    { setting: "Range", values: "`min` and `max`, 0 and 100 by default", unavailable: null },
    {
      setting: "Format",
      values: "Any `Intl.NumberFormatOptions`; the share of the range as a percentage by default",
      unavailable: null,
    },
    { setting: "Locale", values: "Any locale, `en` by default", unavailable: null },
    {
      setting: "Spoken value",
      values: "The formatted value, or the words `getAriaValueText` returns",
      unavailable: null,
    },
  ],
  anatomy: {
    Drawing: MeterAnatomy,
    parts: [
      {
        name: "Container",
        details: [{ label: "Gap", ...gap }],
      },
      {
        name: "Track",
        details: [
          { label: "Width", ...trackWidth },
          { label: "Height", ...trackHeight },
          { label: "Radius", value: "full", from: "rounded-full" },
          { label: "Fill", value: "muted", from: "bg-muted" },
        ],
      },
      {
        name: "Fill",
        details: [
          { label: "Height", value: "6px", from: "h-full" },
          { label: "Fill", value: "foreground 70%", from: "bg-foreground/70" },
        ],
      },
      {
        name: "Value",
        details: [
          { label: "Width", ...valueWidth },
          { label: "Text", ...textSize },
          { label: "Digits", value: "tabular", from: "tabular-nums" },
          { label: "Alignment", value: "end", from: "text-end" },
        ],
      },
    ],
  },
  color: [{ name: "Meter", container: "bg-muted", label: "bg-foreground/70", border: "inherits" }],
  states: meterStates,
  measurements: {
    heading: "Part",
    columns: ["Width", "Height", "Gap to next", "Text size"],
    rows: [
      { name: "Track", cells: [trackWidth, trackHeight, gap, null] },
      { name: "Value", cells: [valueWidth, null, null, textSize] },
    ],
  },
}
