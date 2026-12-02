import type { Story } from "../../playground/rule-notes.tsx"

export const labelPickerStory = {
  who: "Any team member who can edit a policy record",
  situation:
    "Opened one policy record, such as Quarterly access review, and reached its Labels field in the details panel",
  goals: [
    {
      goal: "See the record's labels",
      visits: "most",
      basis: "Developer's answer, 2026-12-01",
    },
    {
      goal: "Add a label",
      visits: "some",
      basis: "Developer's answer, 2026-12-01; ux-references.md Linear issue list picker",
    },
    {
      goal: "Change a label",
      visits: "few",
      basis: "Developer's answer, 2026-12-01",
    },
    {
      goal: "Remove a label",
      visits: "few",
      basis: "Developer's answer, 2026-12-01; record-labels-rules.ts rule 8",
    },
  ],
  primaryAction: {
    action: "Move on to the record's other details",
    basis: "Developer's answer, 2026-12-01",
  },
  neverNeeds: ["Who added each label and when", "How many records carry each label"],
} as const satisfies Story
