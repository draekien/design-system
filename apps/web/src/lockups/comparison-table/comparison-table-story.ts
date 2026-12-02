import type { Story } from "../../playground/rule-notes.tsx"

export const comparisonTableStory = {
  who: "Anyone comparing records' values, such as a billing admin reviewing invoices",
  situation: "Opened the invoices table to see what is waiting on payment",
  goals: [
    {
      goal: "Compare values across records down a column",
      visits: "most",
      basis: "comparison-table-rules.ts rule 1",
    },
    {
      goal: "See where each group stands, such as how much is waiting on payment",
      visits: "some",
      basis: "comparison-table-rules.ts rule 5",
    },
    {
      goal: "Act on several records at once, such as sending reminders",
      visits: "some",
      basis: "comparison-table-rules.ts rule 13",
    },
    {
      goal: "See a record's breakdown, such as an invoice's lines",
      visits: "few",
      basis: "comparison-table-rules.ts rule 6",
    },
    {
      goal: "Check a record's details without leaving the table",
      visits: "few",
      basis: "Developer's answer, 2026-11-22; comparison-table-rules.ts rules 15 and 16",
    },
  ],
  primaryAction: {
    action: "Open the record",
    basis: "Developer's answer, 2026-11-22; comparison-table-rules.ts rule 11",
  },
  neverNeeds: [
    "Every invoice's lines at rest",
    "Invoice, Lines, Paid % and Due columns on a phone",
  ],
} as const satisfies Story
