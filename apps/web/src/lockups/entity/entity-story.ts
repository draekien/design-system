import type { Story } from "../../playground/rule-notes.tsx"

export const entityStory = {
  who: "Anyone who meets a person, team or organisation as a value on any surface: a fact, a row, a card or a hover card",
  situation:
    "Reading one record or scanning many, such as the compliance task Quarterly access review owned by Mira Okafor, whether the name sits in a list row, a card, a table cell or a hover card",
  goals: [
    {
      goal: "Recognise who it is at a glance",
      visits: "most",
      basis: "Developer's answer, 2026-11-29; Geist Entity in ux-references.md",
    },
    {
      goal: "Learn more about them in place, such as their role or team",
      visits: "some",
      basis: "Developer's answer, 2026-11-29; rank 4 Enrich in design-rules.md",
    },
    {
      goal: "Tell a person from a team or organisation",
      visits: "few",
      basis: "Developer's answer, 2026-11-29",
    },
    {
      goal: "Go to their profile",
      visits: "few",
      basis: "Developer's answer, 2026-11-29; rank 5 Elsewhere in design-rules.md",
    },
  ],
  primaryAction: {
    action: "Open their hover card",
    basis: "Developer's answer, 2026-11-29",
  },
  neverNeeds: [
    "Their contact details at rest, such as email or phone",
    "Their presence or local time",
    "Their role beside every name",
    "When they joined or last acted",
  ],
} as const satisfies Story
