import type * as React from "react"
import { Status, StatusDescription, StatusMedia, StatusName } from "@/components/status.tsx"
import { AnatomyContainer, AnatomyPart } from "../../playground/anatomy.tsx"
import { px, type SourcedState, type SourcedValue, type Specification } from "../specification.ts"
import { DotRow, State } from "./status-parts.specifications.tsx"

export const statusFills = [
  {
    fill: "none",
    use: "Not started, such as a draft",
    name: "Draft",
    dot: "text-muted-foreground",
  },
  { fill: "half", use: "Under way, such as a review", name: "In review", dot: "inherits" },
  { fill: "full", use: "Finished, such as an approval", name: "Approved", dot: "inherits" },
] as const

export const statusStates = [
  {
    name: "Long description",
    change: "The description truncates first",
    from: ["grow", "basis-0", "truncate"],
    Specimen: () => (
      <State
        fill="half"
        name="In review"
        description="waiting on legal sign-off"
        className="w-48"
      />
    ),
  },
  {
    name: "Long name",
    change: "The name truncates when it cannot fit",
    from: ["truncate", "min-w-0"],
    Specimen: () => <State fill="half" name="Waiting on the finance team" className="w-40" />,
  },
  {
    name: "Dot alone",
    change: "In `ListRowMedia`, the name and description are read but not drawn",
    from: ["**:data-[abbreviation=long]:sr-only"],
    Specimen: () => <DotRow fill="half" state="In review" record="INV-2041" />,
  },
] as const satisfies ReadonlyArray<SourcedState>

const gap = px(8, "gap-related")

const dotSize = px(10, "size-2.5")

const ring: SourcedValue = {
  value: "1.5px, drawn 1px in Chrome",
  from: "border-(length:--status-media-ring)",
}

const [firstFill, ...otherFills] = statusFills

function variantRow({ fill, use, name }: (typeof statusFills)[number]) {
  return { name: fill, use, Specimen: () => <State fill={fill} name={name} /> }
}

function colorRow({ fill, dot }: (typeof statusFills)[number]) {
  return { name: fill, container: dot, label: "inherits", border: "text-muted-foreground" }
}

function StatusAnatomy(): React.ReactElement {
  return (
    <AnatomyContainer n={1}>
      <Status
        data-anatomy-box
        className="rounded-md border px-4 py-2 sm:gap-5 sm:px-6 sm:py-4 sm:text-2xl"
      >
        <AnatomyPart n={2} side="up">
          <StatusMedia fill="half" className="sm:size-6 sm:border-3" />
        </AnatomyPart>
        <AnatomyPart n={3} side="down">
          <StatusName>In review</StatusName>
        </AnatomyPart>
        <AnatomyPart n={4} side="up">
          <StatusDescription className="basis-auto">since 3 Oct</StatusDescription>
        </AnatomyPart>
      </Status>
    </AnatomyContainer>
  )
}

export const statusSpecification: Specification = {
  variants: [
    {
      by: "Fill",
      rows: [variantRow(firstFill), ...otherFills.map(variantRow)],
    },
  ],
  configurations: [
    {
      setting: "Description",
      values: "`StatusDescription`, or none",
      unavailable: "`ListRowMedia`, which draws the dot alone",
    },
    {
      setting: "Narrow parts",
      values: "A list, table or card part set to abbreviate draws the dot alone below its width",
      unavailable: null,
    },
  ],
  anatomy: {
    Drawing: StatusAnatomy,
    parts: [
      { name: "Container", details: [{ label: "Gap", ...gap }] },
      {
        name: "Media",
        details: [
          { label: "Size", ...dotSize },
          { label: "Border", ...ring },
          { label: "Shape", value: "circle", from: "rounded-full" },
        ],
      },
      {
        name: "Name",
        details: [
          { label: "Text", value: "inherits", from: null },
          { label: "Overflow", value: "one line", from: "truncate" },
        ],
      },
      {
        name: "Description",
        details: [
          { label: "Color", value: "muted-foreground", from: "text-muted-foreground" },
          { label: "Width", value: "rest of the line", from: "grow basis-0" },
        ],
      },
    ],
  },
  colorColumn: "Fill",
  colorParts: { container: "Dot", label: "Name", border: "Description" },
  color: [colorRow(firstFill), ...otherFills.map(colorRow)],
  states: statusStates,
  wideStates: true,
  measurements: {
    heading: "Part",
    columns: ["Size", "Border", "Gap"],
    rows: [
      { name: "Status", cells: [null, null, gap] },
      { name: "StatusMedia", cells: [dotSize, ring, null] },
    ],
  },
}
