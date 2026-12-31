import { Shield01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { Chip, ChipAction, ChipMedia, ChipName } from "@/components/chip.tsx"
import { AnatomyContainer, AnatomyPart } from "../../playground/anatomy.tsx"
import { forcedFocus, forcedInsetFocus } from "../forced-focus.ts"
import { px, type SourcedState, type SourcedValue, type Specification } from "../specification.ts"
import {
  FilterChip,
  IconChip,
  MoreChip,
  PersonChip,
  RemovableChip,
  ToggleChip,
  ValueChip,
} from "./chip-parts.specifications.tsx"

const forcedHover = "bg-state-active text-foreground"

export const chipStates = [
  {
    name: "Rest",
    change: "A chip that shows a value has no hover or pressed style",
    from: ["border-border"],
    Specimen: () => (
      <div className="flex flex-wrap items-center justify-center gap-related">
        <ValueChip />
        <ToggleChip />
      </div>
    ),
  },
  {
    name: "Toggle on",
    change: "The edge and text darken",
    from: ["aria-pressed:border-foreground"],
    Specimen: () => <ToggleChip pressed />,
  },
  {
    name: "Toggle hover",
    change: "A tint and darker text",
    from: [
      "[&[aria-pressed]]:not-data-disabled:hover:bg-state-active",
      "[&[aria-pressed]]:not-data-disabled:hover:text-foreground",
    ],
    Specimen: () => <ToggleChip className={forcedHover} />,
  },
  {
    name: "Action hover",
    change: "A tint and darker icon",
    from: ["enabled:hover:bg-state-active", "enabled:hover:text-foreground"],
    Specimen: () => <RemovableChip actionClassName={forcedHover} />,
  },
  {
    name: "Segment menu open",
    change: "The segment keeps its hover tint",
    from: ["data-popup-open:bg-state-active", "data-popup-open:text-foreground"],
    Specimen: () => <FilterChip operatorProps={{ "data-popup-open": "" }} />,
  },
  {
    name: "Action focus",
    change: "2px outline inside the button; a segment draws the same",
    from: [
      "focus-visible:outline-2",
      "focus-visible:outline-ring",
      "focus-visible:-outline-offset-2",
    ],
    Specimen: () => <RemovableChip actionClassName={forcedInsetFocus} />,
  },
  {
    name: "Toggle focus",
    change: "2px outline, 2px outside",
    from: ["focus-visible:outline-offset-2"],
    Specimen: () => <ToggleChip className={forcedFocus} />,
  },
  {
    name: "Disabled",
    change: "50% opacity on a toggle, action or segment",
    from: ["[&[aria-pressed]]:data-disabled:opacity-50", "disabled:opacity-50"],
    Specimen: () => (
      <div className="flex flex-wrap items-center justify-center gap-related">
        <ToggleChip disabled />
        <RemovableChip disabled />
      </div>
    ),
  },
] as const satisfies ReadonlyArray<SourcedState>

const containerDetails = [
  { label: "Height", value: "24px", from: "h-6" },
  { label: "Side padding", value: "8px", from: "px-2" },
  { label: "Padding by an action", value: "0px", from: "has-data-[slot=chip-action]:pr-0" },
  { label: "Gap between parts", value: "4px", from: "gap-1" },
  { label: "Radius", value: "full", from: "rounded-full" },
  { label: "Edge", value: "1px border", from: "border-border" },
] as const

const mediaDetails = [
  { label: "Icon", value: "14px", from: "size-3.5" },
  { label: "Avatar", value: "16px", from: "has-data-[slot=avatar]:size-4" },
  { label: "Color", value: "muted-foreground", from: "text-muted-foreground" },
] as const

const nameDetails = [
  { label: "Text", value: "12px", from: "text-xs" },
  { label: "Overflow", value: "truncates", from: "truncate" },
] as const

const actionDetails = [
  { label: "Size", value: "22px", from: "size-5.5" },
  { label: "Icon", value: "12px", from: "[&>svg]:size-3" },
  { label: "Hit area", value: "24px", from: "after:size-hit-min" },
  { label: "Touch hit area", value: "44px", from: "pointer-coarse:after:size-hit-coarse" },
] as const

function ChipAnatomy(): React.ReactElement {
  return (
    <AnatomyContainer n={1}>
      <Chip
        data-anatomy-box
        className="sm:h-16 sm:gap-4 sm:ps-5 sm:text-3xl sm:has-data-[slot=chip-action]:pr-4"
      >
        <AnatomyPart n={2} side="up">
          <ChipMedia className="sm:size-8">
            <HugeiconsIcon icon={Shield01Icon} />
          </ChipMedia>
        </AnatomyPart>
        <AnatomyPart n={3} side="down">
          <ChipName>Security</ChipName>
        </AnatomyPart>
        <AnatomyPart n={4} side="up">
          <ChipAction
            label="Remove Security"
            tabIndex={-1}
            className="rounded-full sm:size-14 sm:[&>svg]:size-7"
          />
        </AnatomyPart>
      </Chip>
    </AnatomyContainer>
  )
}

const toggleHit = [
  px(24, "[&[aria-pressed]]:after:h-hit-min"),
  px(44, "[&[aria-pressed]]:pointer-coarse:after:h-hit-coarse"),
] as const

export const chipMeasurements = [
  {
    name: "Chip",
    cells: [px(24, "h-6"), null, null, px(8, "px-2"), px(8, "px-2"), px(12, "text-xs"), null],
  },
  {
    name: "With ChipMedia",
    cells: [
      px(24, "h-6"),
      null,
      null,
      px(8, "px-2"),
      px(8, "px-2"),
      px(12, "text-xs"),
      px(14, "size-3.5"),
    ],
  },
  {
    name: "Pill with Avatar",
    cells: [
      px(24, "h-6"),
      null,
      null,
      px(4, "has-data-[slot=avatar]:pl-1"),
      px(8, "px-2"),
      px(12, "text-xs"),
      px(16, "has-data-[slot=avatar]:size-4"),
    ],
  },
  {
    name: "With ChipAction",
    cells: [
      px(24, "h-6"),
      null,
      null,
      px(8, "px-2"),
      px(0, "has-data-[slot=chip-action]:pr-0"),
      px(12, "text-xs"),
      null,
    ],
  },
  {
    name: "Toggle",
    cells: [
      px(24, "h-6"),
      ...toggleHit,
      px(8, "px-2"),
      px(8, "px-2"),
      px(12, "text-xs"),
      px(14, "size-3.5"),
    ],
  },
  {
    name: "ChipSegment",
    cells: [
      px(22, "h-5.5"),
      px(24, "after:h-hit-min"),
      px(44, "pointer-coarse:after:h-hit-coarse"),
      px(6, "px-1.5"),
      px(6, "px-1.5"),
      px(12, "text-xs"),
      px(14, "[&>svg]:size-3.5"),
    ],
  },
  {
    name: "ChipAction",
    cells: [
      px(22, "size-5.5"),
      px(24, "after:size-hit-min"),
      px(44, "pointer-coarse:after:size-hit-coarse"),
      null,
      null,
      null,
      px(12, "[&>svg]:size-3"),
    ],
  },
] as const satisfies ReadonlyArray<{
  name: string
  cells: ReadonlyArray<SourcedValue | null>
}>

export const chipColors = [
  { name: "Chip", container: null, label: "inherits", border: "border-border" },
  { name: "Toggle on", container: null, label: "inherits", border: "border-foreground" },
  {
    name: "Toggle off",
    container: null,
    label: "text-muted-foreground",
    border: "border-control-border",
  },
  {
    name: "Filter property and operator",
    container: null,
    label: "text-muted-foreground",
    border: "border-control-border",
  },
  {
    name: "Filter value",
    container: null,
    label: "text-foreground",
    border: "border-control-border",
  },
  { name: "ChipMedia", container: null, label: "text-muted-foreground", border: null },
  {
    name: "ChipSegment",
    container: null,
    label: "text-muted-foreground",
    border: "border-control-border",
  },
  { name: "ChipAction", container: null, label: "text-muted-foreground", border: null },
  {
    name: "ChipSegment or toggle off, hovered",
    container: "bg-state-active",
    label: "text-foreground",
    border: "border-control-border",
  },
  {
    name: "ChipAction, hovered",
    container: "bg-state-active",
    label: "text-foreground",
    border: null,
  },
] as const satisfies ReadonlyArray<{
  name: string
  container: string | null
  label: string | null
  border: string | null
}>

export const chipSpecification: Specification = {
  colorColumn: "Part",
  colorParts: { container: "Fill", label: "Text or icon", border: "Edge" },
  variants: [
    {
      by: "Shape",
      rows: [
        {
          name: 'shape="pill"',
          use: "The default, for a record's values.",
          Specimen: () => <ValueChip shape="pill" />,
        },
        {
          name: 'shape="badge"',
          use: "For a chip beside square controls, a toggle or a filter.",
          Specimen: () => <ValueChip shape="badge" />,
        },
      ],
    },
    {
      by: "Content",
      rows: [
        { name: "Name", use: "For a value its word describes.", Specimen: () => <ValueChip /> },
        { name: "Icon", use: "For a value with a known icon.", Specimen: IconChip },
        { name: "Avatar", use: "For a person.", Specimen: PersonChip },
        {
          name: "Action",
          use: "For a value the reader can remove here.",
          Specimen: () => <RemovableChip />,
        },
        { name: "More", use: "For the values a run does not draw.", Specimen: MoreChip },
      ],
    },
    {
      by: "Kind",
      rows: [
        { name: "Value", use: "To show one value of a property.", Specimen: () => <ValueChip /> },
        {
          name: "Toggle",
          use: "For a choice that is on or off.",
          Specimen: () => <ToggleChip pressed />,
        },
        {
          name: "Filter",
          use: "For a filter's property, operator and value.",
          Specimen: () => <FilterChip />,
        },
      ],
    },
  ],
  configurations: [
    { setting: "Shape", values: "`pill` (default), `badge`", unavailable: null },
    { setting: "Media", values: "Icon or `Avatar`", unavailable: null },
    {
      setting: "Action",
      values: "`ChipAction`",
      unavailable: "A chip that is itself a button or link",
    },
    { setting: "Segments", values: "`ChipSegment`", unavailable: null },
    { setting: "Pressed", values: "On, off", unavailable: "A chip not rendered as a `Toggle`" },
    {
      setting: "Disabled",
      values: "`Toggle`, `ChipAction`, `ChipSegment`",
      unavailable: "A chip that shows a value",
    },
  ],
  anatomy: {
    Drawing: ChipAnatomy,
    parts: [
      { name: "Container", details: containerDetails },
      { name: "Media", details: mediaDetails },
      { name: "Name", details: nameDetails },
      { name: "Action", details: actionDetails },
    ],
  },
  color: [...chipColors],
  states: chipStates,
  measurements: {
    heading: "Part",
    columns: [
      "Height",
      "Hit height",
      "Touch hit height",
      "Start padding",
      "End padding",
      "Text size",
      "Icon or avatar",
    ],
    rows: chipMeasurements,
  },
}
