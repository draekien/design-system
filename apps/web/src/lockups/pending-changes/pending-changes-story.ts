import type { Story } from "../../playground/rule-notes.tsx"

export const pendingChangesStory = {
  who: "A workspace admin",
  situation:
    "Reviewing a team's pending changes, such as staged role changes for Security, to commit them together or discard one",
  goals: [
    {
      goal: "Commit all changes",
      visits: "most",
      basis: "Developer's answer, 2026-12-21",
    },
    {
      goal: "Check each change: who it affects and their role before and after",
      visits: "some",
      basis: "Developer's answer, 2026-12-21",
    },
    {
      goal: "Discard one change before it is committed",
      visits: "some",
      basis: "Developer's answer, 2026-12-21",
    },
    {
      goal: "Remove a member from the workspace",
      visits: "few",
      basis: "Developer's answer, 2026-12-21",
    },
  ],
  primaryAction: {
    action: "Commit the changes",
    basis: "Developer's answer, 2026-12-21",
  },
  neverNeeds: [],
} as const satisfies Story
