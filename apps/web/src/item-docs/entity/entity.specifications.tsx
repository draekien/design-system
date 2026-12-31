import type * as React from "react"
import { Entity, EntityDescription, EntityMedia, EntityName } from "@/components/entity.tsx"
import { AnatomyContainer, AnatomyPart } from "../../playground/anatomy.tsx"
import { px, type SourcedState, type SourcedValue, type Specification } from "../specification.ts"
import { MediaRow, Named, Pictured } from "./entity-parts.specifications.tsx"

export const entityStates = [
  {
    name: "Long description",
    change: "The description truncates first",
    from: ["grow", "basis-0", "truncate"],
    Specimen: () => (
      <Named
        name="Priya Shah"
        initials="PS"
        description="Regional operations and compliance"
        className="w-56"
      />
    ),
  },
  {
    name: "Long name",
    change: "The name truncates when it cannot fit",
    from: ["truncate", "min-w-0"],
    Specimen: () => <Named name="Evangeline Vandenberghe" initials="EV" className="w-40" />,
  },
  {
    name: "Media alone",
    change: "In `ListRowMedia` and abbreviated parts, the name and description are read, not drawn",
    from: ['abbreviation: "long"', "**:data-[abbreviation=long]:sr-only"],
    Specimen: () => <MediaRow name="Mira Okafor" initials="MO" record="INV-2041" />,
  },
] as const satisfies ReadonlyArray<SourcedState>

const gap = px(8, "gap-related")
const mediaSize = px(24, "[--avatar-size:--spacing(6)]")
const smallMediaSize = px(20, "[--avatar-size:--spacing(5)]")
const initialsSize = px(10, "text-micro")

export const entityMeasurements = [
  { name: "Entity", cells: [null, null, gap] },
  { name: "EntityMedia", cells: [mediaSize, initialsSize, null] },
  { name: 'EntityMedia size="default"', cells: [smallMediaSize, initialsSize, null] },
] as const satisfies ReadonlyArray<{ name: string; cells: ReadonlyArray<SourcedValue | null> }>

function EntityAnatomy(): React.ReactElement {
  return (
    <AnatomyContainer n={1}>
      <Entity
        data-anatomy-box
        className="rounded-md border px-3 py-2 sm:gap-5 sm:px-6 sm:py-4 sm:text-2xl"
      >
        <AnatomyPart n={2} side="up">
          <EntityMedia className="sm:text-base sm:[--avatar-size:--spacing(10)]">PS</EntityMedia>
        </AnatomyPart>
        <AnatomyPart n={3} side="down">
          <EntityName>Priya Shah</EntityName>
        </AnatomyPart>
        <AnatomyPart n={4} side="up">
          <EntityDescription className="basis-auto">Finance</EntityDescription>
        </AnatomyPart>
      </Entity>
    </AnatomyContainer>
  )
}

export const entitySpecification: Specification = {
  variants: [
    {
      by: "Media",
      rows: [
        {
          name: "Initials",
          use: "A person with no picture",
          Specimen: () => <Named name="Priya Shah" initials="PS" />,
        },
        { name: "Picture", use: "A person with a picture", Specimen: Pictured },
        {
          name: "Seed",
          use: "A person with a stable id and no picture",
          Specimen: () => <Named name="Jonas Lindqvist" initials="JL" seed="usr_1014" />,
        },
        {
          name: 'shape="square"',
          use: "A team or organization",
          Specimen: () => <Named name="Accounts team" initials="AT" shape="square" />,
        },
      ],
    },
    {
      by: "Content",
      rows: [
        {
          name: "Name",
          use: "Who it is",
          Specimen: () => <Named name="Mira Okafor" initials="MO" />,
        },
        {
          name: "Name and description",
          use: "One detail that tells people apart",
          Specimen: () => <Named name="Mira Okafor" initials="MO" description="Finance" />,
        },
      ],
    },
  ],
  configurations: [
    {
      setting: "Picture",
      values: "`AvatarImage` and `AvatarFallback`, or initials",
      unavailable: null,
    },
    { setting: "Seed", values: "`seed` on `EntityMedia`, or none", unavailable: null },
    { setting: "Shape", values: "`circle` (default), `square`", unavailable: null },
    { setting: "Media size", values: "`lg` (default), `default`", unavailable: null },
    {
      setting: "Description",
      values: "`EntityDescription`, or none",
      unavailable: "Parts that draw the media alone",
    },
  ],
  anatomy: {
    Drawing: EntityAnatomy,
    parts: [
      { name: "Container", details: [{ label: "Gap", ...gap }] },
      {
        name: "Media",
        details: [
          { label: "Size", ...mediaSize },
          { label: "Shape", value: "circle", from: "rounded-full" },
          { label: "Fill", value: "muted", from: "bg-muted" },
          { label: "Initials", value: "10px uppercase", from: "text-micro uppercase" },
        ],
      },
      {
        name: "Name",
        details: [
          { label: "Text", value: "inherits", from: null },
          { label: "Overflow", value: "one line, truncated", from: "truncate" },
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
  colorColumn: "Part",
  colorParts: { container: "Fill", label: "Text", border: "Edge" },
  color: [
    { name: "Media", container: "bg-muted", label: "text-muted-foreground", border: null },
    { name: "Name", container: null, label: "inherits", border: null },
    { name: "Description", container: null, label: "text-muted-foreground", border: null },
  ],
  states: entityStates,
  wideStates: true,
  measurements: {
    heading: "Part",
    columns: ["Size", "Initials", "Gap"],
    rows: entityMeasurements,
  },
}
