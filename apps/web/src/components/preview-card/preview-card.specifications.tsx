import { CardFact, CardFacts, CardFooter, CardName, CardSubject } from "@/components/card.tsx"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"
import { forcedFocus } from "../forced-focus.ts"
import { px, type SourcedState, type SourcedValue, type Specification } from "../specification.ts"
import { PreviewCardAnatomy } from "./preview-card-anatomy.specifications.tsx"
import { OpenPreview, Person, PersonDetails } from "./preview-card-open.specifications.tsx"

export const previewCardStates = [
  {
    name: "Closed",
    change: "Only the value shows, with no tint",
    from: ["render={<span />}"],
    Specimen: () => (
      <PreviewCard>
        <PreviewCardTrigger>
          <Person initials="PS" name="Priya Shah" />
        </PreviewCardTrigger>
        <PreviewCardContent>
          <PersonDetails name="Priya Shah" description="Approver · Finance" />
        </PreviewCardContent>
      </PreviewCard>
    ),
  },
  {
    name: "Focus",
    change: "2px outline, 2px outside, on a trigger with tabIndex={0}",
    from: [
      "[&[tabindex='0']]:focus-visible:outline-2",
      "[&[tabindex='0']]:focus-visible:outline-offset-2",
    ],
    Specimen: () => (
      <PreviewCard>
        <PreviewCardTrigger tabIndex={0} className={forcedFocus}>
          <Person initials="LT" name="Lena Tran" />
        </PreviewCardTrigger>
        <PreviewCardContent>
          <PersonDetails name="Lena Tran" description="Auditor · Finance" />
        </PreviewCardContent>
      </PreviewCard>
    ),
  },
  {
    name: "Open",
    change:
      "Opens 300ms after hover or keyboard focus, from 97% scale over 150ms; closes without motion",
    from: ["delay={300}", "closeDelay={0}", "data-ending-style:duration-0"],
    Specimen: () => (
      <OpenPreview trigger={<Person initials="MO" name="Mira Okafor" />} className="h-28">
        <PersonDetails name="Mira Okafor" description="Record owner · Security" />
      </OpenPreview>
    ),
  },
] as const satisfies ReadonlyArray<SourcedState>

export const previewCardMeasurements = [
  {
    name: "Trigger",
    cells: [null, px(24, "min-h-6 min-w-6"), px(44, null), null, null, null, null],
  },
  {
    name: "Card",
    cells: [
      px(240, "w-60"),
      null,
      null,
      px(12, "p-3"),
      px(10, "rounded-lg"),
      px(8, "gap-related"),
      px(4, "sideOffset = 4,"),
    ],
  },
] as const satisfies ReadonlyArray<{ name: string; cells: ReadonlyArray<SourcedValue | null> }>

const triggerDetails = [
  { label: "Smallest size", value: "24px", from: "min-h-6 min-w-6" },
  { label: "Element", value: "span", from: "render={<span />}" },
  { label: "Part", value: "PreviewCardTrigger", from: null },
] as const

const surfaceDetails = [
  { label: "Width", value: "240px", from: "w-60" },
  { label: "Padding", value: "12px", from: "p-3" },
  { label: "Radius", value: "10px", from: "rounded-lg" },
  { label: "Fill", value: "popover", from: "bg-popover" },
  { label: "Ring", value: "1px inset", from: "inset-ring" },
  { label: "Shadow", value: "popover", from: "shadow-popover" },
  { label: "Distance from trigger", value: "4px", from: "sideOffset = 4," },
] as const

const nameDetails = [
  { label: "Text", value: "14px", from: "**:data-[slot=card-name]:text-sm" },
  { label: "Weight", value: "500", from: "**:data-[slot=card-name]:font-medium" },
  { label: "Lines", value: "no limit", from: "**:data-[slot=card-name]:line-clamp-none" },
  { label: "Part", value: "CardName", from: null },
] as const

const descriptionDetails = [
  { label: "Text", value: "12px", from: "text-xs" },
  { label: "Color", value: "muted-foreground", from: "text-muted-foreground" },
  { label: "Lines", value: "wraps", from: "**:data-[slot=card-description]:whitespace-normal" },
  { label: "Part", value: "CardDescription", from: null },
] as const

const linkDetails = [
  { label: "Text", value: "12px", from: "[&>a]:text-xs" },
  { label: "Hit area height", value: "24px", from: "[&>a]:after:h-hit-min" },
  { label: "Part", value: "a link in CardAside", from: null },
] as const

const contentRows = [
  {
    name: "Subject",
    use: "For the name and one line about the entity.",
    Specimen: () => (
      <OpenPreview trigger={<Person initials="PS" name="Priya Shah" />} className="h-28">
        <PersonDetails name="Priya Shah" description="Approver · Finance" />
      </OpenPreview>
    ),
  },
  {
    name: "Facts",
    use: "For a few values that name themselves.",
    Specimen: () => (
      <OpenPreview trigger="INV-2041" className="h-44">
        <CardSubject>
          <CardName>INV-2041</CardName>
        </CardSubject>
        <CardFacts>
          <CardFact label="Customer">Bluegum Health</CardFact>
          <CardFact label="Due">Due 2 Nov 2026</CardFact>
        </CardFacts>
        <CardFooter>Sent by Mira Okafor</CardFooter>
      </OpenPreview>
    ),
  },
  {
    name: "Link",
    use: "For a card that leads to the entity's own page.",
    Specimen: () => (
      <OpenPreview trigger={<Person initials="DN" name="Dana Nguyen" />} className="h-28">
        <PersonDetails name="Dana Nguyen" description="Billing lead" link="Profile" />
      </OpenPreview>
    ),
  },
] as const

export const previewCardSpecification: Specification = {
  variants: [{ by: "Content", rows: contentRows }],
  configurations: [
    {
      setting: "Side",
      values: "`top`, `right`, `bottom` (default), `left`, `inline-start`, `inline-end`",
      unavailable: null,
    },
    { setting: "Align", values: "`start` (default), `center`, `end`", unavailable: null },
    { setting: "Distance", values: "4px (default), any `sideOffset`", unavailable: null },
    {
      setting: "Keyboard focus",
      values: "Off (default), on with `tabIndex={0}`",
      unavailable: null,
    },
    { setting: "Container", values: "`<body>` (default), any element", unavailable: null },
    { setting: "Actions", values: "Links only", unavailable: "`CardAction`, `more`" },
  ],
  anatomy: {
    Drawing: PreviewCardAnatomy,
    parts: [
      { name: "Trigger", details: triggerDetails },
      { name: "Card", details: surfaceDetails },
      { name: "Name", details: nameDetails },
      { name: "Description", details: descriptionDetails },
      { name: "Link", details: linkDetails },
    ],
  },
  colorColumn: "Part",
  colorParts: { border: "Ring" },
  color: [
    {
      name: "PreviewCardContent",
      container: "bg-popover",
      label: "text-popover-foreground",
      border: "inset-ring-border",
    },
    {
      name: "CardDescription",
      container: null,
      label: "text-muted-foreground",
      border: null,
    },
  ],
  wideStates: true,
  states: previewCardStates,
  measurements: {
    heading: "Part",
    columns: [
      "Width",
      "Smallest size",
      "Touch size when focusable",
      "Padding",
      "Radius",
      "Gap between parts",
      "Distance from trigger",
    ],
    rows: previewCardMeasurements,
  },
}
