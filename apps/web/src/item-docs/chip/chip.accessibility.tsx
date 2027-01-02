import type { Accessibility } from "../accessibility.ts"
import { forcedFocus, forcedInsetFocus } from "../forced-focus.ts"
import { PropertyToggles } from "./chip-parts.guidelines.tsx"
import {
  FilterChip,
  IconChip,
  MoreChip,
  RemovableChip,
  ToggleChip,
  ValueChip,
} from "./chip-parts.specifications.tsx"

function LabelledRun(): React.ReactElement {
  return (
    <span className="flex items-center gap-related">
      <span className="sr-only">Labels:</span>
      <ValueChip />
    </span>
  )
}

export const chipAccessibility: Accessibility = {
  cases: [
    "Hear a record's values and the property they belong to",
    "Learn how many values are not drawn and what they are",
    "Remove a value and know which one",
    "Turn a choice on or off",
    "Change a filter's operator or value",
  ],
  topics: [
    {
      title: "Color contrast",
      body: "Text needs 4.5:1; an icon, a control's edge or a focus ring needs 3:1. A value chip's hairline edge is decoration, because its word carries the value.",
      examples: [
        {
          Specimen: () => <ValueChip />,
          text: "Value",
          measures: [{ term: "Text", foreground: "foreground", background: "background" }],
        },
        {
          Specimen: IconChip,
          text: "Icon",
          measures: [{ term: "Mark", foreground: "muted-foreground", background: "background" }],
        },
        {
          Specimen: () => <ToggleChip />,
          text: "Toggle off",
          measures: [
            { term: "Label", foreground: "muted-foreground", background: "background" },
            { term: "Edge", foreground: "control-border", background: "background" },
          ],
        },
        {
          Specimen: () => <ToggleChip pressed />,
          text: "Toggle on",
          measures: [{ term: "Edge", foreground: "foreground", background: "background" }],
        },
        {
          Specimen: () => <FilterChip value="Audit" />,
          text: "Filter",
          measures: [
            { term: "Label", foreground: "muted-foreground", background: "background" },
            { term: "Edge", foreground: "control-border", background: "background" },
          ],
        },
      ],
    },
    {
      title: "Focus and target size",
      body: "ChipAction and ChipSegment draw a 2px ring inside, and a toggle chip outside. Each has a 24px hit area, 44px on a touch screen. A chip rendered as another control gets no larger hit area.",
      examples: [
        {
          Specimen: () => <RemovableChip actionClassName={forcedInsetFocus} />,
          text: "Focused action",
          measures: [{ term: "Ring", foreground: "ring", background: "background" }],
        },
        {
          Specimen: () => <ToggleChip className={forcedFocus} />,
          text: "Focused toggle",
          measures: [{ term: "Ring", foreground: "ring", background: "background" }],
        },
      ],
    },
    {
      title: "Color is not the only signal",
      body: "A toggle chip's pressed state is announced. On screen, only its colors change unless you swap its icon with the state.",
      examples: [
        {
          Specimen: () => <PropertyToggles icons="change" />,
          text: "The icon follows the state",
          measures: [],
        },
      ],
    },
    {
      title: "Text size and truncation",
      body: "A chip grows with the text size. A name wider than its space is cut off on screen and still read in full, so keep names short.",
      examples: [],
    },
    {
      title: "Hover cards",
      body: "A screen reader is not told about a hover card, so ChipMore holds its values in hidden text. A value chip takes no focus; pass tabIndex 0 to its trigger when nothing else shows the card's content.",
      examples: [],
    },
  ],
  keyboard: {
    keys: [
      { keys: "Tab", action: "Move to a ChipAction, a segment or a group of toggle chips" },
      { keys: "Space or Enter", action: "Run an action, open a segment's menu or press a toggle" },
      { keys: "Left and right arrows", action: "Move between the toggle chips in a group" },
      { keys: "Esc", action: "Close a tooltip or a menu" },
    ],
    notes: [
      "A chip that only shows a value is skipped by Tab.",
      "Tab skips a disabled ChipAction, segment or toggle.",
    ],
  },
  labelling: {
    body: "Put the property's name before a run in text for screen readers. Name a ChipAction with the action and the value. Give a filter chip role group and an aria-label.",
    examples: [
      { role: "text", name: "Labels: Security", Specimen: LabelledRun },
      { role: "text", name: "2 more labels: Audit, Compliance", Specimen: MoreChip },
      { role: "button", name: "Remove Security", Specimen: () => <RemovableChip /> },
      {
        role: "button",
        name: "Mute notifications",
        Specimen: () => <ToggleChip name="Mute notifications" />,
      },
      {
        role: "group",
        name: "Label filter",
        Specimen: () => <FilterChip />,
      },
    ],
  },
}
