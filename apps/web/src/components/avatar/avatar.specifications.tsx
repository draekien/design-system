import type * as React from "react"
import { Avatar, AvatarFallback } from "@/components/avatar.tsx"
import { AnatomyPart } from "../../playground/anatomy.tsx"
import { px, type SourcedState, type Specification } from "../specification.ts"
import { Person, Watchers } from "./avatar-parts.specifications.tsx"

export const avatarShapes = [
  { shape: "circle", use: "For a person.", initials: "MO", seed: "usr_1000" },
  { shape: "square", use: "For a team or organization.", initials: "ST", seed: "team_1014" },
] as const

export const avatarSizes = [
  { size: "default", use: "Inside a line of metadata, the default." },
  { size: "lg", use: "In an entity, or a row of people." },
] as const

export const avatarStates = [
  {
    name: "Initials",
    change: "Shown until a picture loads, or when there is none",
    from: ["avatar-fallback"],
    Specimen: () => <Person initials="MO" size="lg" />,
  },
  {
    name: "Picture",
    change: "Fills the shape and covers the initials",
    from: ["object-cover"],
    Specimen: () => <Person initials="MO" size="lg" picture />,
  },
  {
    name: "Generated",
    change: "With `seed` and no picture, initials sit on a gradient drawn from it",
    from: ["data-art:from-art-avatar-start"],
    Specimen: () => <Person initials="AR" size="lg" seed="usr_1027" />,
  },
  {
    name: "Group at rest",
    change: "Each avatar covers half of the one before",
    from: ["*:data-[slot=avatar]:not-first:-ms-(--avatar-offset)"],
    Specimen: () => <Watchers count={3} size="lg" />,
  },
  {
    name: "Group spread",
    change: "On hover, focus or open, the avatars move 4px apart",
    from: [
      "[&:is(:hover,:focus-visible,[data-popup-open],[data-spread])>[data-slot=avatar]:not(:first-child)]:ms-1",
    ],
    Specimen: () => <Watchers count={3} size="lg" data-spread="" />,
  },
] as const satisfies ReadonlyArray<SourcedState>

const diameter = {
  default: px(20, "[--avatar-size:--spacing(5)]"),
  lg: px(24, "[--avatar-size:--spacing(6)]"),
}

const text = px(10, "text-micro")

const offset = "[--avatar-offset:calc(var(--avatar-size)*var(--avatar-overlap))]"

const spread = px(
  4,
  "[&:is(:hover,:focus-visible,[data-popup-open],[data-spread])>[data-slot=avatar]:not(:first-child)]:ms-1"
)

const groupRing = px(2, "*:data-[slot=avatar]:ring-2")

const triggerHeight = px(24, "min-h-6")

const touchHeight = px(44, "[&:is(button,a)]:pointer-coarse:min-h-11")

function AvatarAnatomy(): React.ReactElement {
  return (
    <AnatomyPart n={1} side="down" className="h-auto sm:h-auto">
      <Avatar
        data-anatomy-box
        className="overflow-visible border text-xl [--avatar-size:--spacing(16)] sm:text-3xl sm:[--avatar-size:--spacing(24)]"
      >
        <AvatarFallback>
          <AnatomyPart n={2} side="up">
            MO
          </AnatomyPart>
        </AvatarFallback>
      </Avatar>
    </AnatomyPart>
  )
}

const [circle, square] = avatarShapes

function shapeRow({ shape, use, initials, seed }: (typeof avatarShapes)[number]) {
  return {
    name: shape,
    use,
    Specimen: () => <Person initials={initials} shape={shape} size="lg" seed={seed} />,
  }
}

const [regular, large] = avatarSizes

function sizeRow({ size, use }: (typeof avatarSizes)[number]) {
  return { name: size, use, Specimen: () => <Person initials="MO" size={size} seed="usr_1000" /> }
}

export const avatarSpecification: Specification = {
  variants: [
    { by: "Shape", rows: [shapeRow(circle), shapeRow(square)] },
    { by: "Size", rows: [sizeRow(regular), sizeRow(large)] },
  ],
  configurations: [
    { setting: "Picture", values: "`AvatarImage`, or none", unavailable: null },
    {
      setting: "Seed",
      values:
        "A stable id for a gradient with initials in the text color, or none for a plain fill with muted initials",
      unavailable: null,
    },
    {
      setting: "Group maximum",
      values: "`max`, 3 by default; one extra avatar is drawn instead of +1",
      unavailable: null,
    },
    {
      setting: "Group size",
      values: "`size` on `AvatarGroup`",
      unavailable: "`size` on an `Avatar` inside the group, which is ignored",
    },
  ],
  anatomy: {
    Drawing: AvatarAnatomy,
    parts: [
      {
        name: "Container",
        details: [
          { label: "Size", ...diameter.default },
          { label: "Shape", value: "circle", from: "rounded-full" },
          { label: "Team radius", value: "6px", from: "rounded-sm" },
          { label: "Fill", value: "muted", from: "bg-muted" },
        ],
      },
      {
        name: "Initials",
        details: [
          { label: "Text", ...text },
          { label: "Weight", value: "500", from: "font-medium" },
          { label: "Case", value: "uppercase", from: "uppercase" },
          { label: "Color", value: "muted-foreground", from: "text-muted-foreground" },
        ],
      },
    ],
  },
  colorColumn: "Fallback",
  colorParts: { container: "Fill", label: "Initials", border: "Border" },
  color: [{ name: "no seed", container: "bg-muted", label: "text-muted-foreground", border: null }],
  states: avatarStates,
  measurements: {
    columns: [
      "Diameter",
      "Initials",
      "Group overlap",
      "Spread gap",
      "Group ring",
      "Trigger height",
      "Touch trigger height",
    ],
    rows: [
      {
        name: "default",
        cells: [
          diameter.default,
          text,
          px(10, offset),
          spread,
          groupRing,
          triggerHeight,
          touchHeight,
        ],
      },
      {
        name: "lg",
        cells: [diameter.lg, text, px(12, offset), spread, groupRing, triggerHeight, touchHeight],
      },
    ],
  },
}
