import { Meter } from "@/components/meter.tsx"
import type { Accessibility } from "../accessibility.ts"
import { barDroppedClass } from "./meter.specifications.tsx"
import { Labelled } from "./meter-parts.guidelines.tsx"
import { Paid } from "./meter-parts.specifications.tsx"

export const meterAccessibility: Accessibility = {
  cases: [
    "Hear what is measured and its current value",
    "Read the value as text without judging the length of the bar",
  ],
  topics: [
    {
      title: "Color contrast",
      body: "The value is text and needs 4.5:1. The fill meets 3:1 against its track, but the track is faint against the page, so read the written value. Measured on the default theme.",
      examples: [
        {
          Specimen: () => (
            <Labelled label="Paid">
              <Paid />
            </Labelled>
          ),
          text: null,
          measures: [{ term: "Text", foreground: "foreground", background: "background" }],
        },
      ],
    },
    {
      title: "No keyboard stop",
      body: "A meter takes no focus and does nothing on press. Tab skips it.",
      examples: [],
    },
    {
      title: "Value read once",
      body: "The meter itself gives a screen reader its value. The written value is hidden from it, so it is not read twice.",
      examples: [],
    },
    {
      title: "Abbreviated rows",
      body: "Where the bar is dropped, the value stays on screen and the meter keeps its name.",
      examples: [
        {
          Specimen: () => (
            <Labelled label="Paid">
              <Paid className={barDroppedClass} />
            </Labelled>
          ),
          text: "Bar dropped",
          measures: [],
        },
      ],
    },
    {
      title: "Text size",
      body: "The bar and the value both grow with the text size.",
      examples: [],
    },
  ],
  labelling: {
    body: "Pass aria-label saying what is measured. The value is read as format writes it; pass getAriaValueText to add words, such as the limit.",
    examples: [
      {
        role: "meter",
        name: "Paid",
        Specimen: () => (
          <Labelled label="Paid">
            <Paid />
          </Labelled>
        ),
      },
      {
        role: "meter",
        name: "Seats assigned",
        Specimen: () => (
          <Labelled label="Seats assigned">
            <Meter
              value={18}
              max={25}
              format={{ style: "decimal" }}
              getAriaValueText={(value) => `${value} of 25 seats`}
              aria-label="Seats assigned"
            />
          </Labelled>
        ),
      },
    ],
  },
}
