import type * as React from "react"
import { Kbd } from "@/components/kbd.tsx"
import { AnatomyPart } from "../../playground/anatomy.tsx"
import type { SourcedState, Specification } from "../specification.ts"
import { Command, CommandK } from "./kbd-parts.specifications.tsx"

function KbdAnatomy(): React.ReactElement {
  return (
    <div className="flex items-center gap-12">
      <AnatomyPart n={1} side="up" className="h-auto sm:h-auto">
        <Kbd>Esc</Kbd>
      </AnatomyPart>
      <AnatomyPart n={2} side="down" className="h-auto sm:h-auto">
        <CommandK />
      </AnatomyPart>
      <AnatomyPart n={3} side="up" className="h-auto sm:h-auto">
        <Command />
      </AnatomyPart>
    </div>
  )
}

const kbdStates = [
  {
    name: "Rest",
    change: null,
    from: [],
    Specimen: () => <CommandK />,
  },
  {
    name: "Key held",
    change: "That key darkens and loses its bottom edge",
    from: [],
    Specimen: () => <CommandK held="key" />,
  },
  {
    name: "Shortcut complete",
    change: "Every key darkens and the whole cap moves 2px down",
    from: [],
    Specimen: () => <CommandK held="shortcut" />,
  },
  {
    name: "Action succeeded",
    change: "A light band crosses the cap once",
    from: [],
    Specimen: () => <CommandK celebrate />,
  },
] as const satisfies ReadonlyArray<SourcedState>

export const kbdSpecification: Specification = {
  configurations: [
    { setting: "Name", values: "`label`, for a symbol", unavailable: null },
    { setting: "Element", values: "`<kbd>` by default; set with `render`", unavailable: null },
  ],
  anatomy: {
    Drawing: KbdAnatomy,
    parts: [
      {
        name: "Key",
        details: [
          { label: "Height", value: "20px", from: "h-5" },
          { label: "Narrowest", value: "20px", from: "min-w-5" },
          { label: "Side padding", value: "5px", from: "px-1.25" },
          { label: "Fill", value: "muted", from: "bg-muted" },
          { label: "Text", value: "12px", from: "text-label" },
          { label: "Bottom edge", value: "2px inside the cap", from: null },
          { label: "Radius", value: "8px squircle", from: null },
        ],
      },
      {
        name: "Combination",
        details: [
          { label: "Between keys", value: "1px", from: "gap-px" },
          {
            label: "Between shortcuts",
            value: "8px",
            from: "has-data-[slot=kbd-group]:gap-related",
          },
        ],
      },
      {
        name: "Symbol",
        details: [
          {
            label: "Size",
            value: "a capital letter's height; ⌃ ← → match it in width",
            from: null,
          },
          { label: "Stroke", value: "1.25px", from: null },
        ],
      },
    ],
  },
  color: [
    { name: "Kbd", container: "bg-muted", label: "text-foreground", border: null },
    {
      name: "Kbd in a tooltip",
      container: "in-data-[slot=tooltip-content]:bg-background/15",
      label: "in-data-[slot=tooltip-content]:text-background",
      border: null,
    },
  ],
  states: kbdStates,
  measurements: {
    heading: "Part",
    columns: ["Height", "Side padding", "Radius"],
    rows: [
      {
        name: "Key",
        cells: [
          { value: "20px", from: "h-5" },
          { value: "5px", from: "px-1.25" },
          { value: "8px", from: null },
        ],
      },
    ],
  },
}
