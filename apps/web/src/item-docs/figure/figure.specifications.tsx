import type * as React from "react"
import { Figure } from "@/components/figure.tsx"
import { AnatomyPart } from "../../playground/anatomy.tsx"
import type { SourcedState, Specification } from "../specification.ts"
import { Amount } from "./figure-amount.specifications.tsx"

export const compactClass =
  "**:data-[abbreviation=long]:sr-only **:data-[abbreviation=short]:inline"

export const figureStates = [
  {
    name: "Full",
    change: "The value as `format` and `locale` write it",
    from: ['data-abbreviation="long"'],
    Specimen: () => <Amount />,
  },
  {
    name: "Compact",
    change: "Compact notation, in a `ButtonAddon` or an abbreviated list, table or card fact",
    from: ['data-abbreviation="short"', 'notation: "compact"'],
    Specimen: () => <Amount className={compactClass} />,
  },
] as const satisfies ReadonlyArray<SourcedState>

function FigureAnatomy(): React.ReactElement {
  return (
    <AnatomyPart n={1} side="up">
      <Figure
        value={12_840.5}
        format={{ style: "currency", currency: "AUD" }}
        locale="en-AU"
        className="sm:text-3xl"
      />
    </AnatomyPart>
  )
}

export const figureSpecification: Specification = {
  configurations: [
    {
      setting: "Format",
      values: "Any `Intl.NumberFormatOptions`, such as currency, percent or unit",
      unavailable: null,
    },
    { setting: "Locale", values: "Any locale, `en` by default", unavailable: null },
    { setting: "Render", values: "Another element in place of `<data>`", unavailable: null },
  ],
  anatomy: {
    Drawing: FigureAnatomy,
    parts: [
      {
        name: "Number",
        details: [
          { label: "Digits", value: "tabular", from: "tabular-nums" },
          { label: "Lines", value: "one, never wraps", from: "whitespace-nowrap" },
          { label: "Space before", value: "auto in a flex row", from: "ms-auto" },
        ],
      },
    ],
  },
  states: figureStates,
}
