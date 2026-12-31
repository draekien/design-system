import { Figure } from "@/components/figure.tsx"
import type { Accessibility } from "../accessibility.ts"
import { compactClass } from "./figure.specifications.tsx"
import { aud } from "./figure-data.ts"

function Total(): React.ReactElement {
  return (
    <span>
      <Figure value={12_840.5} format={aud} locale="en-AU" />
    </span>
  )
}

export const figureAccessibility: Accessibility = {
  cases: [
    "Hear a number in full, with the unit its format gives it",
    "Hear the full value where the screen shows a compact one",
  ],
  topics: [
    {
      title: "Color contrast",
      body: "Figure sets no color and takes the color of the text around it. Text needs 4.5:1. Measured on the default theme.",
      examples: [
        {
          Specimen: Total,
          text: null,
          measures: [{ term: "Text", foreground: "foreground", background: "background" }],
        },
        {
          Specimen: () => (
            <span className="text-muted-foreground">
              <Figure value={960} format={aud} locale="en-AU" />
            </span>
          ),
          text: null,
          measures: [{ term: "Text", foreground: "muted-foreground", background: "background" }],
        },
      ],
    },
    {
      title: "No keyboard stop",
      body: "Figure takes no focus and does nothing on press. Tab skips it.",
      examples: [],
    },
    {
      title: "Compact values",
      body: "Where the screen shows the compact form, a screen reader still reads the full value.",
      examples: [
        {
          Specimen: () => (
            <span>
              <Figure value={128_400} className={compactClass} />
            </span>
          ),
          text: "Read as 128,400",
          measures: [],
        },
      ],
    },
    {
      title: "Text size",
      body: "The figure grows with the text size. It never wraps, so leave room for the longest value.",
      examples: [],
    },
  ],
  labelling: {
    body: "A figure has no role or name of its own and is read as its formatted text. Put a visible label or column header beside it that says what it counts.",
    examples: [
      { role: "text", name: "$12,840.50", Specimen: Total },
      {
        role: "text",
        name: "Approval rate 87.4%",
        Specimen: () => (
          <span>
            Approval rate{" "}
            <Figure value={0.874} format={{ style: "percent", maximumFractionDigits: 1 }} />
          </span>
        ),
      },
      {
        role: "text",
        name: "Attachment 48.2 MB",
        Specimen: () => (
          <span>
            Attachment <Figure value={48.2} format={{ style: "unit", unit: "megabyte" }} />
          </span>
        ),
      },
    ],
  },
}
