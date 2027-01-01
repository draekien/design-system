import type * as React from "react"
import { Checkbox } from "@/components/checkbox.tsx"
import { Label } from "@/components/label.tsx"
import { AnatomyPart } from "../../playground/anatomy.tsx"
import { px, type SourcedState, type Specification } from "../specification.ts"

function LabelAnatomy(): React.ReactElement {
  return (
    <AnatomyPart n={1} side="up" className="h-auto sm:h-auto">
      <Label>
        <Checkbox />
        Email me
      </Label>
    </AnatomyPart>
  )
}

export const labelStates = [
  {
    name: "Rest",
    change: null,
    from: [],
    Specimen: () => (
      <Label>
        <Checkbox />
        Email me
      </Label>
    ),
  },
  {
    name: "Control disabled",
    change: "The cursor shows not allowed; the control dims itself",
    from: ["has-data-disabled:cursor-not-allowed"],
    Specimen: () => (
      <Label>
        <Checkbox disabled />
        Email me
      </Label>
    ),
  },
] as const satisfies ReadonlyArray<SourcedState>

export const labelSpecification: Specification = {
  configurations: [
    { setting: "Element", values: "`<label>` by default; set with `render`", unavailable: null },
  ],
  anatomy: {
    Drawing: LabelAnatomy,
    parts: [
      {
        name: "Label",
        details: [
          { label: "Text", value: "14px medium", from: "text-sm" },
          { label: "Shortest", ...px(24, "min-h-hit-min") },
          { label: "Shortest on touch", ...px(44, "pointer-coarse:min-h-hit-coarse") },
          { label: "Between control and words", ...px(8, "gap-related") },
        ],
      },
    ],
  },
  states: labelStates,
  measurements: {
    heading: "Pointer",
    columns: ["Shortest", "Gap"],
    rows: [
      { name: "Fine", cells: [px(24, "min-h-hit-min"), px(8, "gap-related")] },
      { name: "Coarse", cells: [px(44, "pointer-coarse:min-h-hit-coarse"), px(8, "gap-related")] },
    ],
  },
}
