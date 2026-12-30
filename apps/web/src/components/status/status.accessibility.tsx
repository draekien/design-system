import type { Accessibility } from "../accessibility.ts"
import { DotRow, State } from "./status-parts.specifications.tsx"

function InReview(): React.ReactElement {
  return <State fill="half" name="In review" />
}

export const statusAccessibility: Accessibility = {
  cases: [
    "Hear a record's state by name",
    "Hear the detail that follows the name, such as a date",
    "Read the state without relying on color",
  ],
  topics: [
    {
      title: "Color contrast",
      body: "Text needs 4.5:1 against what is behind it, and the dot needs 3:1. Measured on the default theme's page background.",
      examples: [
        {
          Specimen: InReview,
          text: "Name and filled dot",
          measures: [
            { term: "Label", foreground: "foreground", background: "background" },
            { term: "Mark", foreground: "foreground", background: "background" },
          ],
        },
        {
          Specimen: () => <State fill="half" name="In review" description="since 3 Oct" />,
          text: "Description",
          measures: [{ term: "Text", foreground: "muted-foreground", background: "background" }],
        },
        {
          Specimen: () => <State fill="none" name="Draft" />,
          text: "Empty dot",
          measures: [{ term: "Mark", foreground: "muted-foreground", background: "background" }],
        },
      ],
    },
    {
      title: "Shape without color",
      body: "An empty dot has a dashed ring, and half and full dots differ by how much is filled. With forced colors, the half and full dots lose their fill and look the same.",
      examples: [],
    },
    {
      title: "Keyboard focus",
      body: "A status takes no focus and has no keys. A dot drawn alone needs peek or the record's page to show keyboard users its name.",
      examples: [],
    },
    {
      title: "Text size",
      body: "The dot and text grow with the text size. A name or description that does not fit truncates, and screen readers still read it in full.",
      examples: [],
    },
  ],
  labelling: {
    body: "The dot is hidden from screen readers, so StatusName states the state. A status has no role, so its name and description are read as text. Inside a link, they join the link's name.",
    examples: [
      { role: "text", name: "In review", Specimen: InReview },
      {
        role: "text",
        name: "Approved on 3 Oct",
        Specimen: () => <State fill="full" name="Approved" description="on 3 Oct" />,
      },
      {
        role: "link",
        name: "In review INV-2041",
        Specimen: () => <DotRow fill="half" state="In review" record="INV-2041" />,
      },
    ],
  },
}
