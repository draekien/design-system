import type * as React from "react"
import { Checkbox } from "@/components/checkbox.tsx"
import { AnatomyPart } from "../../playground/anatomy.tsx"
import { forcedFocus } from "../forced-focus.ts"
import type { SourcedState, SourcedValue, Specification } from "../specification.ts"
import { Pair } from "./checkbox-parts.specifications.tsx"

const zoom = 4

function CheckboxAnatomy(): React.ReactElement {
  return (
    <span className="relative inline-flex">
      <AnatomyPart n={1} side="up" className="h-auto sm:h-auto">
        <span inert className="flex" style={{ zoom }}>
          <Checkbox aria-label="Anatomy example" checked />
        </span>
      </AnatomyPart>
      <AnatomyPart n={2} side="down" className="absolute inset-2 h-auto sm:h-auto">
        <span className="size-full" />
      </AnatomyPart>
    </span>
  )
}

export const checkboxStates = [
  {
    name: "Rest",
    change: "Unchecked has an edge and no mark; checked fills and draws a check mark",
    from: ["border-control-border", "data-checked:bg-primary"],
    Specimen: () => <Pair name="Rest" />,
  },
  {
    name: "Hover",
    change: "The edge of an unchecked box darkens; a checked box does not change",
    from: ["hover:border-muted-foreground"],
    Specimen: () => <Pair name="Hover" unchecked={{ className: "border-muted-foreground" }} />,
  },
  {
    name: "Focus",
    change: "2px outline, 2px outside",
    from: [
      "focus-visible:outline-solid",
      "focus-visible:outline-2",
      "focus-visible:outline-offset-2",
      "focus-visible:outline-ring",
    ],
    Specimen: () => (
      <Pair
        name="Focus"
        unchecked={{ className: forcedFocus }}
        checked={{ className: forcedFocus }}
      />
    ),
  },
  {
    name: "Mixed",
    change: "Filled with a dash in place of the check mark",
    from: ["data-indeterminate:bg-primary", "indeterminate === true ? mixedPath : checkPath"],
    Specimen: () => <Checkbox aria-label="Mixed" indeterminate />,
  },
  {
    name: "Invalid",
    change: "A red edge, on an unchecked box only",
    from: ["aria-invalid:not-data-checked:not-data-indeterminate:border-destructive"],
    Specimen: () => <Checkbox aria-label="Invalid" aria-invalid />,
  },
  {
    name: "Disabled",
    change: "50% opacity; a checked box turns gray",
    from: ["data-disabled:opacity-50", "data-disabled:data-checked:bg-muted-foreground"],
    Specimen: () => (
      <Pair name="Disabled" unchecked={{ disabled: true }} checked={{ disabled: true }} />
    ),
  },
  {
    name: "Read-only",
    change: "Full opacity; a checked box turns gray",
    from: ["data-readonly:data-checked:bg-muted-foreground", "data-readonly:cursor-default"],
    Specimen: () => (
      <Pair name="Read-only" unchecked={{ readOnly: true }} checked={{ readOnly: true }} />
    ),
  },
] as const satisfies ReadonlyArray<SourcedState>

const boxSize: SourcedValue = { value: "16px", from: "size-4" }

const markSize: SourcedValue = { value: "12px", from: "size-3" }

const radius: SourcedValue = { value: "5px", from: "rounded-checkbox" }

const edge: SourcedValue = { value: "1px", from: "border" }

const hit: SourcedValue = { value: "24px", from: "after:size-hit-min" }

const touch: SourcedValue = { value: "44px", from: "pointer-coarse:after:size-hit-coarse" }

export const checkboxSpecification: Specification = {
  colorColumn: "State",
  colorParts: { container: "Fill", label: "Mark", border: "Edge" },
  configurations: [
    { setting: "Value", values: "Unchecked, checked, mixed", unavailable: null },
    { setting: "Invalid", values: "On, off", unavailable: "Red edge on checked or mixed" },
    { setting: "Disabled", values: "On, off", unavailable: null },
    { setting: "Read-only", values: "On, off", unavailable: null },
  ],
  anatomy: {
    Drawing: CheckboxAnatomy,
    parts: [
      {
        name: "Box",
        details: [
          { label: "Size", ...boxSize },
          { label: "Radius", ...radius },
          { label: "Corner", value: "squircle", from: "[corner-shape:squircle]" },
          { label: "Edge", ...edge },
          { label: "Hit area", ...hit },
          { label: "Touch area", ...touch },
        ],
      },
      {
        name: "Mark",
        details: [
          { label: "Size", ...markSize },
          { label: "Stroke", value: "1.5px", from: "stroke-2" },
          { label: "Draws in", value: "150ms", from: "duration-quick" },
        ],
      },
    ],
  },
  color: [
    {
      name: "Unchecked",
      container: "bg-background",
      label: null,
      border: "border-control-border",
    },
    {
      name: "Unchecked, hover",
      container: "bg-background",
      label: null,
      border:
        "not-data-checked:not-data-indeterminate:not-data-disabled:not-data-readonly:not-aria-invalid:hover:border-muted-foreground",
    },
    {
      name: "Checked",
      container: "data-checked:bg-primary",
      label: "text-primary-foreground",
      border: "data-checked:border-ring",
    },
    {
      name: "Mixed",
      container: "data-indeterminate:bg-primary",
      label: "text-primary-foreground",
      border: "data-indeterminate:border-ring",
    },
    {
      name: "Invalid",
      container: "bg-background",
      label: null,
      border: "aria-invalid:not-data-checked:not-data-indeterminate:border-destructive",
    },
    {
      name: "Disabled, checked",
      container: "data-disabled:data-checked:bg-muted-foreground",
      label: "data-disabled:data-checked:text-background",
      border: "data-disabled:data-checked:border-muted-foreground",
    },
    {
      name: "Read-only, checked",
      container: "data-readonly:data-checked:bg-muted-foreground",
      label: "data-readonly:data-checked:text-background",
      border: "data-readonly:data-checked:border-muted-foreground",
    },
  ],
  states: checkboxStates,
  measurements: {
    heading: "Part",
    columns: ["Width", "Height", "Radius", "Edge"],
    rows: [
      { name: "Box", cells: [boxSize, boxSize, radius, edge] },
      { name: "Mark", cells: [markSize, markSize, null, null] },
      { name: "Hit area", cells: [hit, hit, null, null] },
      { name: "Touch area", cells: [touch, touch, null, null] },
    ],
  },
}
