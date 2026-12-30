import type * as React from "react"
import { Spinner } from "@/components/spinner.tsx"
import { AnatomyPart } from "../../playground/anatomy.tsx"
import type { SourcedState, SourcedValue, Specification } from "../specification.ts"

function SpinnerAnatomy(): React.ReactElement {
  return (
    <AnatomyPart n={1} side="up" className="h-auto sm:h-auto">
      <AnatomyPart n={2} side="down" className="h-auto sm:h-auto">
        <Spinner className="size-16 *:animate-none!" />
      </AnatomyPart>
    </AnatomyPart>
  )
}

export const spinnerStates = [
  {
    name: "Turning",
    change: "One turn a second, at a steady speed",
    from: ["motion-safe:animate-spin"],
    Specimen: () => <Spinner />,
  },
  {
    name: "Reduced motion",
    change: "Holds still with both rings drawn",
    from: ["motion-safe:animate-spin"],
    Specimen: () => <Spinner className="*:animate-none!" />,
  },
] as const satisfies ReadonlyArray<SourcedState>

const ringWidth: SourcedValue = { value: "2px", from: "border-2" }

const turn: SourcedValue = { value: "1s linear", from: "motion-safe:animate-spin" }

export const spinnerSpecification: Specification = {
  configurations: [
    { setting: "Size", values: "16px by default; set with `className`", unavailable: "Ring width" },
    { setting: "Color", values: "The text color; set with `className`", unavailable: null },
    { setting: "Element", values: "`<span>` by default; set with `render`", unavailable: null },
  ],
  anatomy: {
    Drawing: SpinnerAnatomy,
    parts: [
      {
        name: "Track",
        details: [
          { label: "Diameter", value: "16px", from: "size-4" },
          { label: "Ring width", ...ringWidth },
          { label: "Color", value: "text color at 25%", from: "border-current/25" },
          { label: "Shape", value: "circle", from: "rounded-full" },
        ],
      },
      {
        name: "Arc",
        details: [
          { label: "Ring width", ...ringWidth },
          { label: "Color", value: "text color", from: "border-current" },
          { label: "Gap", value: "one quarter", from: "border-t-transparent" },
          { label: "Turn", ...turn },
        ],
      },
    ],
  },
  states: spinnerStates,
  measurements: {
    heading: "Use",
    columns: ["Diameter", "Ring width", "Turn"],
    rows: [
      { name: "Default", cells: [{ value: "16px", from: "size-4" }, ringWidth, turn] },
      { name: "Switch thumb", cells: [{ value: "10px", from: "size-2.5" }, ringWidth, turn] },
    ],
  },
}
