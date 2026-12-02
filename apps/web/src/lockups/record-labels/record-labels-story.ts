import type { Story } from "../../playground/rule-notes.tsx"

export const recordLabelsStory = {
  who: "Anyone scanning a list of records, such as a compliance lead triaging policy records by label",
  situation:
    "Opened this quarter's policy records, such as Quarterly access review, to find the ones under one label, such as Security, that need action",
  goals: [
    {
      goal: "See each record's labels without opening it",
      visits: "most",
      basis: "Developer's answer, 2026-11-29; ux-references.md Linear issue list",
    },
    {
      goal: "Narrow the list to one label, such as Security",
      visits: "some",
      basis: "Developer's answer, 2026-11-29",
    },
    {
      goal: "Narrow the list to one person's records, such as Mira Okafor's",
      visits: "some",
      basis: "Developer's answer, 2026-12-01",
    },
    {
      goal: "Relabel a record in place",
      visits: "few",
      basis: "Developer's answer, 2026-11-29; ux-references.md Linear issue list picker",
    },
    {
      goal: "Choose which properties each row shows",
      visits: "few",
      basis: "Developer's answer, 2026-11-29; ux-references.md Linear Display options",
    },
  ],
  primaryAction: {
    action: "Open the record",
    basis: "Developer's answer, 2026-11-29; list-story.ts primaryAction",
  },
  neverNeeds: [
    "A remove button on every row chip at rest",
    "Who added each label and when",
    "Every label of a record drawn on its row at once",
    "A label colour with no word beside it",
  ],
} as const satisfies Story
