import type { Story } from "../../playground/rule-notes.tsx"

export const profileCardStory = {
  who: "Anyone working on a record who needs something from one of its people",
  situation:
    "Opened a person named in a record's details, such as Mira Okafor, owner of the compliance task Quarterly access review",
  goals: [
    {
      goal: "See who the person is",
      visits: "most",
      basis: "Developer's answer, 2026-11-29; popover-card story goal 1",
    },
    {
      goal: "Contact them",
      visits: "some",
      basis: "Developer's answer, 2026-11-29; popover-card story goal 2",
    },
    {
      goal: "See how busy they are",
      visits: "some",
      basis: "Developer's answer, 2026-11-29; popover-card-rules.ts rule 8",
    },
  ],
  primaryAction: {
    action: "Open their full profile",
    basis: "Developer's answer, 2026-11-29",
  },
  neverNeeds: [
    "The list of their open records",
    "Their full profile",
    "Actions on their part in a record",
  ],
} as const satisfies Story
