import { Flag03Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import {
  InlineItem,
  InlineItemAddon,
  InlineItemLabel,
  InlineItemMedia,
} from "@/components/inline-item.tsx"
import { AnatomyContainer, AnatomyPart } from "../../playground/anatomy.tsx"
import { px, type SourcedState, type SourcedValue, type Specification } from "../specification.ts"
import { InlineItemAsTrigger } from "./inline-item.as-trigger.example.tsx"
import {
  CardOnHover,
  Due,
  NewTabLink,
  Priority,
  RestrictedLink,
  Reviewers,
  State,
} from "./inline-item-parts.specifications.tsx"

export const stateFills = [
  { fill: "none", use: "Not started, such as a draft", name: "Draft" },
  { fill: "half", use: "Under way, such as a review", name: "In review" },
  { fill: "full", use: "Finished, such as an approval", name: "Approved" },
] as const

function fillRow({ fill, use, name }: (typeof stateFills)[number]) {
  return { name: fill, use, Specimen: () => <State fill={fill} name={name} /> }
}

const [firstFill, ...otherFills] = stateFills

const hovered = "before:bg-state-hover"
const open = "before:bg-state-active"
const focused = "before:outline-2 before:outline-foreground before:outline-solid"

export const inlineItemStates = [
  {
    name: "Rest",
    change: "A link or trigger looks the same as plain text",
    from: ["inline-flex"],
    Specimen: () => <Priority />,
  },
  {
    name: "Hover",
    change: "A link or button takes a tint; a hover card trigger does not",
    from: ["hover:before:bg-state-hover", ":not([data-slot=preview-card-trigger])"],
    Specimen: () => <Priority className={hovered} />,
  },
  {
    name: "Popup open",
    change: "A stronger tint while its menu or popover is open",
    from: ["data-popup-open:before:bg-state-active"],
    Specimen: () => <Priority className={open} />,
  },
  {
    name: "Focus",
    change: "2px outline around the tinted area",
    from: ["focus-visible:before:outline-2", "focus-visible:before:outline-foreground"],
    Specimen: () => <Priority className={focused} />,
  },
  {
    name: "Long addon",
    change: "The addon truncates first",
    from: ["grow", "basis-0", "truncate"],
    Specimen: () => (
      <State fill="half" name="In review" addon="waiting on legal sign-off" className="w-48" />
    ),
  },
  {
    name: "Long label",
    change: "The label truncates when it cannot fit",
    from: ["truncate", "min-w-0"],
    Specimen: () => <State fill="half" name="Waiting on the finance team" className="w-40" />,
  },
  {
    name: "Label hidden",
    change:
      "In `ListRowMedia` and in an abbreviated list, table or card part, only the media is drawn",
    from: ['abbreviation: "long"', "**:data-[abbreviation=long]:sr-only"],
    Specimen: () => <Priority className="**:data-[abbreviation=long]:sr-only" />,
  },
] as const satisfies ReadonlyArray<SourcedState>

const height = px(24, "[:where(&:is([data-size],button,a,[tabindex]))]:min-h-hit-min")
const touchHeight = px(44, "[&:is(button,a)]:pointer-coarse:min-h-hit-coarse")
const gap = px(8, "gap-related")

const inlineItemMeasurements = [
  {
    name: "sm",
    cells: [
      height,
      touchHeight,
      px(12, "text-xs"),
      px(14, "size-3.5"),
      px(20, "[--avatar-size:--spacing(5)]"),
      gap,
    ],
  },
  {
    name: "md",
    cells: [
      height,
      touchHeight,
      px(14, "text-sm"),
      px(16, "*:data-[slot=inline-item-media]:size-4"),
      px(24, "**:data-[slot=avatar]:[--avatar-size:--spacing(6)]"),
      gap,
    ],
  },
] as const satisfies ReadonlyArray<{ name: string; cells: ReadonlyArray<SourcedValue> }>

function InlineItemAnatomy(): React.ReactElement {
  return (
    <AnatomyContainer n={1}>
      <InlineItem
        data-anatomy-box
        className="rounded-md border px-4 py-2 sm:gap-5 sm:px-6 sm:py-4 sm:text-2xl"
      >
        <AnatomyPart n={2} side="up">
          <InlineItemMedia className="sm:size-6">
            <HugeiconsIcon icon={Flag03Icon} />
          </InlineItemMedia>
        </AnatomyPart>
        <AnatomyPart n={3} side="down">
          <InlineItemLabel>High</InlineItemLabel>
        </AnatomyPart>
        <AnatomyPart n={4} side="up">
          <InlineItemAddon className="basis-auto">since 3 Oct</InlineItemAddon>
        </AnatomyPart>
      </InlineItem>
    </AnatomyContainer>
  )
}

export const inlineItemSpecification: Specification = {
  variants: [
    {
      by: "Size",
      rows: [
        {
          name: 'size="sm"',
          use: "Metadata under a title",
          Specimen: () => <Due size="sm" />,
        },
        {
          name: 'size="md"',
          use: "A value in a details list or a card",
          Specimen: () => <Due size="md" />,
        },
        {
          name: "No size",
          use: "A value that takes the surrounding text's size",
          Specimen: () => <State fill="half" name="In review" />,
        },
      ],
    },
    {
      by: "Content",
      rows: [
        {
          name: "Icon before",
          use: "An icon that names the property",
          Specimen: () => <Due size="md" />,
        },
        { name: "Icon after", use: "An icon that adds meaning", Specimen: () => <NewTabLink /> },
        {
          name: "Both",
          use: "A property icon and an added meaning",
          Specimen: () => <RestrictedLink size="md" />,
        },
        {
          name: "Avatar group",
          use: "A count of the people shown",
          Specimen: () => <Reviewers size="md" />,
        },
      ],
    },
    {
      by: "Fill",
      rows: [fillRow(firstFill), ...otherFills.map(fillRow)],
    },
    {
      by: "Element",
      rows: [
        { name: "Text", use: "A fact that opens nothing", Specimen: () => <Due size="md" /> },
        { name: "Link", use: "A fact with its own page", Specimen: () => <NewTabLink /> },
        {
          name: "Menu trigger",
          use: "A value the reader can change",
          Specimen: InlineItemAsTrigger,
        },
        {
          name: "Hover card trigger",
          use: "A named thing with more to show",
          Specimen: CardOnHover,
        },
      ],
    },
  ],
  configurations: [
    { setting: "Size", values: "`sm`, `md`, or none", unavailable: null },
    {
      setting: "Media",
      values: "An icon or a state dot before the label, after it, both or none",
      unavailable: null,
    },
    {
      setting: "Avatar",
      values: "`Avatar` or `AvatarGroup`",
      unavailable: null,
    },
    {
      setting: "Media label",
      values: "`label` on `InlineItemMedia`, or none",
      unavailable: null,
    },
    { setting: "Addon", values: "`InlineItemAddon`, or none", unavailable: null },
    {
      setting: "Element",
      values: "Text (default), or a link or trigger through `render`",
      unavailable: null,
    },
  ],
  anatomy: {
    Drawing: InlineItemAnatomy,
    parts: [
      {
        name: "Container",
        details: [
          {
            label: "Height, with a size, link or trigger",
            value: "at least 24px",
            from: "[:where(&:is([data-size],button,a,[tabindex]))]:min-h-hit-min",
          },
          { label: "Gap", ...gap },
          { label: "Text", value: "inherits without a size", from: null },
          {
            label: "Tint radius",
            value: "6px",
            from: "[:where(&:is([data-size],button,a,[tabindex]))]:before:rounded-sm",
          },
          {
            label: "Tint past each side",
            value: "4px",
            from: "[:where(&:is([data-size],button,a,[tabindex]))]:before:-inset-x-1",
          },
          {
            label: "Focus ring",
            value: "2px foreground",
            from: "focus-visible:before:outline-2 focus-visible:before:outline-foreground",
          },
        ],
      },
      {
        name: "Media",
        details: [
          { label: "Size", value: "14px", from: "size-3.5" },
          { label: "Color", value: "muted-foreground", from: "text-muted-foreground" },
          { label: "Shrinks", value: "never", from: "shrink-0" },
        ],
      },
      {
        name: "Label",
        details: [
          { label: "Color", value: "inherits", from: null },
          { label: "Overflow", value: "one line, truncated", from: "truncate" },
        ],
      },
      {
        name: "Addon",
        details: [
          { label: "Color", value: "muted-foreground", from: "text-muted-foreground" },
          { label: "Width", value: "rest of the line", from: "grow basis-0" },
        ],
      },
    ],
  },
  colorColumn: "State",
  colorParts: { container: "Tint", label: "Label", border: "Icon" },
  color: [
    { name: "Rest", container: null, label: "inherits", border: "text-muted-foreground" },
    {
      name: "Hover",
      container:
        "[&:is(button,a):not([data-slot=preview-card-trigger])]:hover:before:bg-state-hover",
      label: "inherits",
      border: "text-muted-foreground",
    },
    {
      name: "Popup open",
      container:
        "[&:is(button,a):not([data-slot=preview-card-trigger])]:data-popup-open:before:bg-state-active",
      label: "inherits",
      border: "text-muted-foreground",
    },
  ],
  states: inlineItemStates,
  wideStates: true,
  measurements: {
    columns: ["Height", "Touch height, link or trigger", "Text size", "Icon", "Avatar", "Gap"],
    rows: inlineItemMeasurements,
  },
}
