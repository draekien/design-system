import type { Guidelines } from "../guideline.ts"
import { EditList } from "./relative-time-parts.guidelines.tsx"
import { Moment } from "./relative-time-parts.specifications.tsx"

export const relativeTimeGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Use a relative time when the reader asks how long ago or how soon. Write the date when the reader needs to quote, file or compare it with a document.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Recent activity reads at a glance as time elapsed.",
        Specimen: () => (
          <span>
            Priya Shah replied <Moment />
          </span>
        ),
      },
      {
        verdict: "dont",
        caption: "A full timestamp leaves the reader to work out how long ago it was.",
        Specimen: () => <span>Priya Shah replied 15 October 2026, 09:12</span>,
      },
      {
        verdict: "do",
        caption: "Write a date on record as the date itself.",
        Specimen: () => <span>INV-2041 issued 15 July 2026</span>,
      },
      {
        verdict: "dont",
        caption: "An issue date written this way cannot be matched to the printed invoice.",
        Specimen: () => (
          <span>
            INV-2041 issued <Moment at="threeMonths" />
          </span>
        ),
      },
    ],
  },
  {
    id: "name-the-event",
    title: "Name the event",
    body: "Say what happened beside the time, or in the column header.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "The word before the time says what happened then.",
        Specimen: () => (
          <span>
            Mira Okafor paid <Moment at="twoDays" />
          </span>
        ),
      },
      {
        verdict: "dont",
        caption: "A time alone could mean created, updated or paid.",
        Specimen: () => (
          <span>
            Mira Okafor <Moment at="twoDays" />
          </span>
        ),
      },
    ],
  },
  {
    id: "just-now",
    title: "The last half minute",
    body: "A moment under 30 seconds away reads as 0 minutes. Write your own words for it.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Show words such as Just now for the first half minute.",
        Specimen: () => <span>Saved just now</span>,
      },
      {
        verdict: "dont",
        caption: "A count of zero reads like a fault.",
        Specimen: () => (
          <span>
            Saved <Moment at="tenSeconds" />
          </span>
        ),
      },
    ],
  },
  {
    id: "old-moments",
    title: "Old moments",
    body: "The count is rounded to one unit, so older moments lose detail.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Dates keep two renewals four months apart distinct.",
        Specimen: () => (
          <div className="flex flex-col items-start gap-related">
            <span>Renewed 15 September 2025</span>
            <span>Renewed 15 May 2025</span>
          </div>
        ),
      },
      {
        verdict: "caution",
        caption: "Moments 13 and 17 months old both read as 1 year ago.",
        Specimen: () => (
          <div className="flex flex-col items-start gap-related">
            <span>
              Renewed <Moment at="thirteenMonths" />
            </span>
            <span>
              Renewed <Moment at="seventeenMonths" />
            </span>
          </div>
        ),
      },
    ],
  },
  {
    id: "narrow-space",
    title: "Narrow space",
    body: "An abbreviated list, table or card fact and a ButtonAddon draw the narrow form. Keep the long form where the row has room.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Long words keep minutes and months clearly apart.",
        Specimen: () => <EditList narrow="keep" />,
      },
      {
        verdict: "caution",
        caption: "In the narrow form, only one letter separates minutes from months.",
        Specimen: () => <EditList narrow="abbreviate" />,
      },
    ],
  },
]
