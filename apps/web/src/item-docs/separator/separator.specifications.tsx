import type * as React from "react"
import { Separator } from "@/components/separator.tsx"
import { AnatomyPart } from "../../playground/anatomy.tsx"
import { px, type Specification } from "../specification.ts"

function SeparatorAnatomy(): React.ReactElement {
  return (
    <div className="flex items-center gap-12">
      <AnatomyPart n={1} side="up" className="h-auto sm:h-auto">
        <div className="w-40">
          <Separator />
        </div>
      </AnatomyPart>
      <AnatomyPart n={2} side="down" className="h-auto sm:h-auto">
        <Separator orientation="vertical" />
      </AnatomyPart>
    </div>
  )
}

const across = {
  value: "the container's width, less the line's side margins",
  from: "w-(--separator-across)",
}

export const separatorSpecification: Specification = {
  configurations: [
    { setting: "Orientation", values: "`horizontal` by default, or `vertical`", unavailable: null },
    { setting: "Element", values: "`<div>` by default; set with `render`", unavailable: null },
  ],
  anatomy: {
    Drawing: SeparatorAnatomy,
    parts: [
      {
        name: "Horizontal",
        details: [
          { label: "Thickness", ...px(1, "border-t") },
          { label: "Length", ...across },
          { label: "Color", value: "border", from: "border-border" },
        ],
      },
      {
        name: "Vertical",
        details: [
          { label: "Thickness", ...px(1, "border-l") },
          { label: "Length", ...px(16, "h-4") },
          { label: "Placement", value: "centered in its row", from: "self-center" },
        ],
      },
    ],
  },
  measurements: {
    heading: "Orientation",
    columns: ["Thickness", "Length"],
    rows: [
      {
        name: "Horizontal",
        cells: [px(1, "border-t"), across],
      },
      { name: "Vertical", cells: [px(1, "border-l"), px(16, "h-4")] },
    ],
  },
}
