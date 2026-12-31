import type { Accessibility } from "../accessibility.ts"
import { narrowFormClass } from "./relative-time.specifications.tsx"
import { Moment } from "./relative-time-parts.specifications.tsx"

export const relativeTimeAccessibility: Accessibility = {
  cases: [
    "Hear how long ago or how soon something happens",
    "Hear the long words where the screen shows the narrow form",
  ],
  topics: [
    {
      title: "Color contrast",
      body: "RelativeTime sets no color and takes the color of the text around it. Text needs 4.5:1. Measured on the default theme.",
      examples: [
        {
          Specimen: () => <Moment />,
          text: null,
          measures: [{ term: "Text", foreground: "foreground", background: "background" }],
        },
        {
          Specimen: () => (
            <span className="text-muted-foreground">
              <Moment at="twoDays" />
            </span>
          ),
          text: null,
          measures: [{ term: "Text", foreground: "muted-foreground", background: "background" }],
        },
      ],
    },
    {
      title: "No keyboard stop",
      body: "A relative time takes no focus and does nothing on press or hover. Tab skips it.",
      examples: [],
    },
    {
      title: "Exact date",
      body: "Neither the screen nor a screen reader gives the exact date. Write it as text where the reader needs it.",
      examples: [],
    },
    {
      title: "Narrow form",
      body: "The narrow form is hidden from screen readers, which read the long words.",
      examples: [
        {
          Specimen: () => <Moment at="twoWeeks" className={narrowFormClass} />,
          text: "Read as 2 weeks ago",
          measures: [],
        },
      ],
    },
    {
      title: "Changing text",
      body: "A new value of now changes the words without announcing them.",
      examples: [],
    },
    {
      title: "Text size",
      body: "The words grow with the text size. They never wrap, so leave room for the longest phrase.",
      examples: [],
    },
  ],
  labelling: {
    body: "A relative time has no name of its own and is read as its words. Put the event beside it, such as Paid or Due.",
    examples: [
      { role: "text", name: "2 hours ago", Specimen: () => <Moment /> },
      {
        role: "text",
        name: "Paid 2 days ago",
        Specimen: () => (
          <span>
            Paid <Moment at="twoDays" />
          </span>
        ),
      },
      {
        role: "text",
        name: "Due in 2 days",
        Specimen: () => (
          <span>
            Due <Moment at="inTwoDays" />
          </span>
        ),
      },
    ],
  },
}
