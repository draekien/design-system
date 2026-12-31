import type { Accessibility } from "../accessibility.ts"
import { BulletAsTrigger } from "./bullet.as-trigger.example.tsx"
import {
  Due,
  NewTabLink,
  Priority,
  RestrictedLink,
  Reviewers,
} from "./bullet-parts.specifications.tsx"

export const bulletAccessibility: Accessibility = {
  cases: [
    "Hear a fact's value, and what its icon adds",
    "Follow a fact that links to a page",
    "Open the picker on a fact and change its value",
  ],
  topics: [
    {
      title: "Color contrast",
      body: "Text needs 4.5:1 against what is behind it; an icon or a focus ring needs 3:1. Measured at rest on the default theme's page background.",
      examples: [
        {
          Specimen: () => <Due size="lg" />,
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
      ],
    },
    {
      title: "Focus and target size",
      body: "A link or button bullet draws a 2px outline on keyboard focus. It is at least 24px high, and 44px high on a touch screen.",
      examples: [],
    },
    {
      title: "Recognizing a link or trigger",
      body: "A bullet that opens something looks like any other at rest. Keyboard focus shows an outline, and a mouse shows a tint except on a hover card trigger. A touch screen shows neither first.",
      examples: [],
    },
    {
      title: "Text size",
      body: "The bullet and its icons grow with the text size. A label that does not fit truncates, and screen readers still read it in full.",
      examples: [],
    },
  ],
  keyboard: {
    keys: [
      { keys: "Tab", action: "Navigate to a link or trigger bullet" },
      { keys: "Enter", action: "Follow a link bullet" },
      { keys: "Enter or Space", action: "Open a trigger bullet's menu" },
    ],
    notes: ["A bullet that renders as text takes no focus."],
  },
  labelling: {
    body: "A plain bullet has no role, so its parts are read as text in the order written. Icons and avatars are hidden unless BulletMedia has a label. An aria-label on a trigger replaces its contents, so include the current value.",
    examples: [
      { role: "text", name: "3 reviewers", Specimen: () => <Reviewers size="lg" /> },
      {
        role: "link",
        name: "Legal, restricted",
        Specimen: () => <RestrictedLink size="lg" />,
      },
      { role: "link", name: "Retention policy, opens in a new tab", Specimen: NewTabLink },
      { role: "button", name: "Change priority, now High", Specimen: BulletAsTrigger },
    ],
  },
}
