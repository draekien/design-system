import type { Story } from "../../playground/rule-notes.tsx"

export const recordListStory = {
  who: "Anyone scanning a list of records, such as a compliance lead with policy records to review",
  situation:
    "Opened a list of records, such as this quarter's policy records, to find the ones that need action",
  goals: [
    {
      goal: "Find the records that need action, such as records waiting for review",
      visits: "most",
      basis: "record-list-rules.ts rules 5, 12 and 25; design-rules.md Grouping and nesting",
    },
    {
      goal: "Check a record's details without leaving the list",
      visits: "some",
      basis: "record-list-rules.ts rules 7, 8 and 11",
    },
    {
      goal: "Act on several records at once",
      visits: "few",
      basis: "record-list-rules.ts rules 13, 14 and 26",
    },
    {
      goal: "Add a record to a group",
      visits: "few",
      basis: "record-list-rules.ts rule 27",
    },
  ],
  primaryAction: { action: "Open the record", basis: "record-list-rules.ts rule 6" },
  neverNeeds: [
    "A record's breakdown or history in its row",
    "Fields beyond the subject and its facts in a row",
    "Action buttons drawn on every row at rest",
  ],
} as const satisfies Story
