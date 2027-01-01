import type { Accessibility } from "../accessibility.ts"
import { InlineItemAsTrigger } from "./inline-item.as-trigger.example.tsx"
import {
  DotRow,
  Due,
  NewTabLink,
  Priority,
  RestrictedLink,
  Reviewers,
  State,
} from "./inline-item-parts.specifications.tsx"

function InReview(): React.ReactElement {
  return <State fill="half" name="In review" />
}

export const inlineItemAccessibility: Accessibility = {
  cases: [
    "Hear a fact's value, and what its icon adds",
    "Follow a fact that links to a page",
    "Open the picker on a fact and change its value",
    "Hear a record's state by name, without relying on color",
  ],
  topics: [
    {
      title: "Color contrast",
      body: "Text needs 4.5:1 against what is behind it; an icon, a dot or a focus ring needs 3:1. Measured at rest on the default theme's page background.",
      examples: [
        {
          Specimen: () => <Due size="md" />,
          text: "Label and icon",
          measures: [
            { term: "Label", foreground: "foreground", background: "background" },
            { term: "Mark", foreground: "muted-foreground", background: "background" },
          ],
        },
        {
          Specimen: () => (
            <Priority className="before:outline-2 before:outline-foreground before:outline-solid" />
          ),
          text: "Focused",
          measures: [{ term: "Ring", foreground: "foreground", background: "background" }],
        },
        {
          Specimen: () => <State fill="half" name="In review" addon="since 3 Oct" />,
          text: "Filled dot and addon",
          measures: [
            { term: "Mark", foreground: "foreground", background: "background" },
            { term: "Text", foreground: "muted-foreground", background: "background" },
          ],
        },
        {
          Specimen: () => <State fill="none" name="Draft" />,
          text: "Empty dot",
          measures: [{ term: "Mark", foreground: "muted-foreground", background: "background" }],
        },
      ],
    },
    {
      title: "Shape without color",
      body: "An empty dot has a dashed ring, and half and full dots differ by how much is filled. With forced colors, the half and full dots lose their fill and look the same.",
      examples: [],
    },
    {
      title: "Focus and target size",
      body: "A link or button item draws a 2px outline on keyboard focus. It is at least 24px high, and 44px high on a touch screen.",
      examples: [],
    },
    {
      title: "Recognizing a link or trigger",
      body: "An item that opens something looks like any other at rest. Keyboard focus shows an outline, and a mouse shows a tint except on a hover card trigger. A touch screen shows neither first.",
      examples: [],
    },
    {
      title: "Text size",
      body: "The item grows with the text size. A label or addon that does not fit truncates, and screen readers still read it in full.",
      examples: [],
    },
  ],
  keyboard: {
    keys: [
      { keys: "Tab", action: "Navigate to a link or trigger item" },
      { keys: "Enter", action: "Follow a link item" },
      { keys: "Enter or Space", action: "Open a trigger item's menu" },
    ],
    notes: [
      "An item that renders as text takes no focus.",
      "A dot drawn alone needs peek or the record's page to show keyboard users its name.",
    ],
  },
  labelling: {
    body: "A plain item has no role, so its parts are read as text in the order written. Media is hidden unless InlineItemMedia has a label, so InlineItemLabel states the value. An aria-label on a trigger replaces its contents, so include the current value.",
    examples: [
      { role: "text", name: "3 reviewers", Specimen: () => <Reviewers size="md" /> },
      {
        role: "link",
        name: "Legal, restricted",
        Specimen: () => <RestrictedLink size="md" />,
      },
      { role: "link", name: "Retention policy, opens in a new tab", Specimen: NewTabLink },
      { role: "button", name: "Change priority, now High", Specimen: InlineItemAsTrigger },
      { role: "text", name: "In review", Specimen: InReview },
      {
        role: "text",
        name: "Approved on 3 Oct",
        Specimen: () => <State fill="full" name="Approved" addon="on 3 Oct" />,
      },
      {
        role: "link",
        name: "In review INV-2041",
        Specimen: () => <DotRow fill="half" state="In review" record="INV-2041" />,
      },
    ],
  },
}
