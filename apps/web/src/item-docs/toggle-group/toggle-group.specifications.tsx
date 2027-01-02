import type * as React from "react"
import { Separator } from "@/components/separator.tsx"
import { ToggleGroup, ToggleGroupItem } from "@/components/toggle-group.tsx"
import { cn } from "@/lib/cn.ts"
import { AnatomyContainer, AnatomyPart } from "../../playground/anatomy.tsx"
import { forcedFocus } from "../forced-focus.ts"
import { px, type SourcedState, type Specification } from "../specification.ts"
import { Nested, Sample } from "./toggle-group-samples.tsx"

export const toggleGroupStates = [
  {
    name: "Separated",
    change: "8px between toggles; `sm` toggles sit 20px apart on a touch screen",
    from: ["gap-related", "pointer-coarse:gap-hit-coarse-gap"],
    Specimen: () => <Sample />,
  },
  {
    name: "Joined",
    change: "Toggles share a 1px edge and only the ends of the block are rounded",
    from: ["[[data-toggle-item]+&]:rounded-s-none", "[&:has(+[data-toggle-item])]:rounded-e-none"],
    Specimen: () => <Sample layout="joined" />,
  },
  {
    name: "Joined, on",
    change: "The on toggle is raised over its neighbors, so its edge is drawn whole",
    from: ["aria-pressed:z-raised"],
    Specimen: () => <Sample layout="joined" on />,
  },
  {
    name: "Joined, focus",
    change: "The focused toggle is raised over its neighbors, so its ring is drawn whole",
    from: ["focus-visible:z-raised", "focus-visible:outline-2"],
    Specimen: () => <Sample layout="joined" italicClassName={cn("z-raised", forcedFocus)} />,
  },
  {
    name: "Nested",
    change: "A divider beside a nested group; `joined` sets it 8px apart instead",
    from: ["first:hidden", "last:hidden", "[*+&]:ms-related"],
    Specimen: () => <Nested />,
  },
  {
    name: "Disabled",
    change: "Every toggle at 50% opacity, nested groups included",
    from: ["data-disabled:opacity-50"],
    Specimen: () => <Sample disabled on />,
  },
] as const satisfies ReadonlyArray<SourcedState>

function ToggleGroupAnatomy(): React.ReactElement {
  return (
    <AnatomyContainer n={1}>
      <div data-anatomy-box className="flex items-center gap-4 rounded-lg border border-dashed p-3">
        <AnatomyPart n={2} side="up" className="h-auto sm:h-auto">
          <ToggleGroup aria-label="Text formatting">
            <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
          </ToggleGroup>
        </AnatomyPart>
        <AnatomyPart n={3} side="down" className="h-auto sm:h-auto">
          <Separator orientation="vertical" aria-hidden="true" />
        </AnatomyPart>
        <AnatomyPart n={4} side="up" className="h-auto sm:h-auto">
          <ToggleGroup aria-label="Alignment">
            <ToggleGroupItem value="left">Left</ToggleGroupItem>
            <ToggleGroupItem value="right">Right</ToggleGroupItem>
          </ToggleGroup>
        </AnatomyPart>
      </div>
    </AnatomyContainer>
  )
}

const overlap = {
  value: "1px overlap",
  from: "[[data-toggle-item]+&]:-ms-px",
}

export const toggleGroupSpecification: Specification = {
  configurations: [
    { setting: "Choice", values: "One (default), several with `multiple`", unavailable: null },
    { setting: "Layout", values: "`separated` (default), `joined`", unavailable: null },
    { setting: "Orientation", values: "`horizontal` (default), `vertical`", unavailable: null },
    { setting: "Variant", values: "`outline` (default), `ghost`", unavailable: null },
    { setting: "Size", values: "`sm`, `md` (default)", unavailable: null },
    { setting: "Disabled", values: "On, off", unavailable: null },
  ],
  variants: [
    {
      by: "Layout",
      rows: [
        {
          name: "separated",
          use: "Toggles that each read as their own control",
          Specimen: () => <Sample />,
        },
        {
          name: "joined",
          use: "Toggles that read as one block and take less width",
          Specimen: () => <Sample layout="joined" />,
        },
      ],
    },
    {
      by: "Variant",
      rows: [
        {
          name: "outline",
          use: "A group on its own, or an on state that must be unmistakable",
          Specimen: () => <Sample on />,
        },
        {
          name: "ghost",
          use: "A toolbar, beside other ghost buttons",
          Specimen: () => <Sample variant="ghost" on />,
        },
      ],
    },
    {
      by: "Orientation",
      rows: [
        { name: "horizontal", use: "A toolbar or a row of settings", Specimen: () => <Sample /> },
        {
          name: "vertical",
          use: "Longer names, or a narrow panel",
          Specimen: () => <Sample orientation="vertical" />,
        },
      ],
    },
  ],
  anatomy: {
    Drawing: ToggleGroupAnatomy,
    parts: [
      {
        name: "Group",
        details: [
          { label: "Between toggles", ...px(8, "gap-related") },
          { label: "On touch", ...px(20, "pointer-coarse:gap-hit-coarse-gap") },
          { label: "Width", value: "its toggles", from: "w-fit" },
        ],
      },
      {
        name: "Item",
        details: [
          { label: "Radius", value: "6px", from: "rounded-sm" },
          { label: "Variant and size", value: "set by the group", from: null },
          { label: "Parts", value: "those of Toggle", from: null },
        ],
      },
      {
        name: "Divider",
        details: [
          { label: "Thickness", ...px(1, "border-l") },
          { label: "Length", ...px(16, "h-4") },
          { label: "Color", value: "border", from: "border-border" },
        ],
      },
      {
        name: "Nested group",
        details: [
          { label: "Choice", value: "its own", from: null },
          { label: "Look", value: "the outer group's unless set", from: null },
        ],
      },
    ],
  },
  wideStates: true,
  states: toggleGroupStates,
  measurements: {
    heading: "Layout",
    columns: ["Between toggles", "Between toggles on touch", "sm height on touch"],
    rows: [
      {
        name: "separated",
        cells: [
          px(8, "gap-related"),
          px(20, "pointer-coarse:gap-hit-coarse-gap"),
          { value: "24px, hit area 44px", from: null },
        ],
      },
      { name: "joined", cells: [overlap, overlap, px(44, "pointer-coarse:h-hit-coarse")] },
    ],
  },
}
