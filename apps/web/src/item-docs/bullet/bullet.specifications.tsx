import { Flag03Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { Bullet, BulletLabel, BulletMedia } from "@/components/bullet.tsx"
import { AnatomyContainer, AnatomyPart } from "../../playground/anatomy.tsx"
import { px, type SourcedState, type SourcedValue, type Specification } from "../specification.ts"
import { BulletAsTrigger } from "./bullet.as-trigger.example.tsx"
import {
  CardOnHover,
  Due,
  NewTabLink,
  Priority,
  RestrictedLink,
  Reviewers,
} from "./bullet-parts.specifications.tsx"

const hovered = "before:bg-state-hover"
const open = "before:bg-state-active"
const focused = "before:outline-2 before:outline-foreground before:outline-solid"

export const bulletStates = [
  {
    name: "Rest",
    change: "A link or trigger looks the same as a plain bullet",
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
    name: "Label hidden",
    change: "In an abbreviated list, table or card part, only the media is drawn",
    from: ['abbreviation: "long"', "**:data-[abbreviation=long]:sr-only"],
    Specimen: () => <Priority className="**:data-[abbreviation=long]:sr-only" />,
  },
] as const satisfies ReadonlyArray<SourcedState>

const height = px(24, "min-h-hit-min")
const touchHeight = px(44, "[&:is(button,a)]:pointer-coarse:min-h-hit-coarse")
const gap = px(8, "gap-related")

export const bulletMeasurements = [
  {
    name: "default",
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
    name: "lg",
    cells: [
      height,
      touchHeight,
      px(14, "data-[size=lg]:text-sm"),
      px(16, "data-[size=lg]:**:data-[slot=bullet-media]:size-4"),
      px(24, "data-[size=lg]:**:data-[slot=avatar]:[--avatar-size:--spacing(6)]"),
      gap,
    ],
  },
] as const satisfies ReadonlyArray<{ name: string; cells: ReadonlyArray<SourcedValue> }>

function BulletAnatomy(): React.ReactElement {
  return (
    <AnatomyContainer n={1}>
      <Bullet
        data-anatomy-box
        className="rounded-md border px-4 py-2 sm:gap-5 sm:px-6 sm:py-4 sm:text-2xl"
      >
        <AnatomyPart n={2} side="up">
          <BulletMedia className="sm:size-6">
            <HugeiconsIcon icon={Flag03Icon} />
          </BulletMedia>
        </AnatomyPart>
        <AnatomyPart n={3} side="down">
          <BulletLabel>High</BulletLabel>
        </AnatomyPart>
      </Bullet>
    </AnatomyContainer>
  )
}

export const bulletSpecification: Specification = {
  variants: [
    {
      by: "Size",
      rows: [
        {
          name: 'size="default"',
          use: "Metadata under a title",
          Specimen: () => <Due />,
        },
        {
          name: 'size="lg"',
          use: "A value in a details list or a card",
          Specimen: () => <Due size="lg" />,
        },
      ],
    },
    {
      by: "Content",
      rows: [
        {
          name: "Icon before",
          use: "An icon that names the property",
          Specimen: () => <Due size="lg" />,
        },
        { name: "Icon after", use: "An icon that adds meaning", Specimen: () => <NewTabLink /> },
        {
          name: "Both",
          use: "A property icon and an added meaning",
          Specimen: () => <RestrictedLink size="lg" />,
        },
        {
          name: "Avatar group",
          use: "A count of the people shown",
          Specimen: () => <Reviewers size="lg" />,
        },
      ],
    },
    {
      by: "Element",
      rows: [
        { name: "Text", use: "A fact that opens nothing", Specimen: () => <Due size="lg" /> },
        { name: "Link", use: "A fact with its own page", Specimen: () => <NewTabLink /> },
        {
          name: "Menu trigger",
          use: "A value the reader can change",
          Specimen: BulletAsTrigger,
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
    { setting: "Size", values: "`default`, `lg`", unavailable: null },
    {
      setting: "Icon",
      values: "Before the label, after it, both or none",
      unavailable: null,
    },
    {
      setting: "Avatar",
      values: "`Avatar` or `AvatarGroup`",
      unavailable: null,
    },
    {
      setting: "Icon label",
      values: "`label` on `BulletMedia`, or none",
      unavailable: null,
    },
    {
      setting: "Element",
      values: "Text (default), or a link or trigger through `render`",
      unavailable: null,
    },
  ],
  anatomy: {
    Drawing: BulletAnatomy,
    parts: [
      {
        name: "Container",
        details: [
          { label: "Height", value: "at least 24px", from: "min-h-hit-min" },
          { label: "Gap", ...gap },
          { label: "Text", value: "12px", from: "text-xs" },
          { label: "Tint radius", value: "6px", from: "before:rounded-sm" },
          { label: "Tint past each side", value: "4px", from: "before:-inset-x-1" },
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
  states: bulletStates,
  measurements: {
    columns: ["Height", "Touch height, link or trigger", "Text size", "Icon", "Avatar", "Gap"],
    rows: bulletMeasurements,
  },
}
