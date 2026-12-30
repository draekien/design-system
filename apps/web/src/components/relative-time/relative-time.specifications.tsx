import type { SourcedState, Specification } from "../specification.ts"
import { Moment, RelativeTimeAnatomy } from "./relative-time-parts.specifications.tsx"

export const relativeTimeUnits = [
  { name: "Minute", use: "Shows up to 59 minutes.", Specimen: () => <Moment at="tenMinutes" /> },
  { name: "Hour", use: "Shows 1 to 23 hours.", Specimen: () => <Moment at="twoHours" /> },
  { name: "Day", use: "Shows 1 to 6 days.", Specimen: () => <Moment at="twoDays" /> },
  { name: "Week", use: "Shows 1 to 4 weeks.", Specimen: () => <Moment at="twoWeeks" /> },
  { name: "Month", use: "Shows 1 to 12 months.", Specimen: () => <Moment at="threeMonths" /> },
  { name: "Year", use: "Shows 1 year or more.", Specimen: () => <Moment at="twoYears" /> },
] as const

export const narrowFormClass =
  "**:data-[abbreviation=long]:sr-only **:data-[abbreviation=short]:inline"

export const relativeTimeStates = [
  {
    name: "Past",
    change: 'Ends in "ago"',
    from: ['data-abbreviation="long"'],
    Specimen: () => <Moment at="twoDays" />,
  },
  {
    name: "Future",
    change: 'Starts with "in"',
    from: ['data-abbreviation="long"'],
    Specimen: () => <Moment at="inTwoDays" />,
  },
  {
    name: "Narrow",
    change: "Short words, in a `ButtonAddon` or an abbreviated list, table or card fact",
    from: ['data-abbreviation="short"', 'style: "narrow"'],
    Specimen: () => <Moment at="twoDays" className={narrowFormClass} />,
  },
] as const satisfies ReadonlyArray<SourcedState>

export const relativeTimeSpecification: Specification = {
  variants: [{ by: "Unit", rows: relativeTimeUnits }],
  configurations: [
    {
      setting: "Moment",
      values: "`dateTime` and `now`, both as date strings",
      unavailable: null,
    },
    { setting: "Locale", values: "Any locale, `en` by default", unavailable: null },
    { setting: "Render", values: "Another element in place of `<time>`", unavailable: null },
  ],
  anatomy: {
    Drawing: RelativeTimeAnatomy,
    parts: [
      {
        name: "Text",
        details: [
          { label: "Digits", value: "tabular", from: "tabular-nums" },
          { label: "Lines", value: "one, never wraps", from: "whitespace-nowrap" },
        ],
      },
    ],
  },
  states: relativeTimeStates,
}
