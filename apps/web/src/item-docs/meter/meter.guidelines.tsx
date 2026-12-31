import { Figure } from "@/components/figure.tsx"
import { Meter } from "@/components/meter.tsx"
import { Spinner } from "@/components/spinner.tsx"
import type { Guidelines } from "../guideline.ts"
import { gigabytes, percent } from "./meter-data.ts"
import { Labelled, PaidTable } from "./meter-parts.guidelines.tsx"

export const meterGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Use a meter to show where a value sits in a known range, such as the share of an invoice paid. It does not report a running task.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Show a count with no upper limit as a figure.",
        Specimen: () => (
          <Labelled label="Comments">
            <Figure value={128} />
          </Labelled>
        ),
      },
      {
        verdict: "dont",
        caption: "A meter stops at 100 by default, so 128 comments read as 100.",
        Specimen: () => (
          <Labelled label="Comments">
            <Meter value={128} format={{ style: "decimal" }} aria-label="Comments" />
          </Labelled>
        ),
      },
      {
        verdict: "do",
        caption: "Show running work with a spinner and words.",
        Specimen: () => (
          <div className="flex items-center gap-related">
            <Spinner />
            <span>Uploading scan.pdf</span>
          </div>
        ),
      },
      {
        verdict: "dont",
        caption: "A meter is announced as a measurement, not as progress on a task.",
        Specimen: () => (
          <Labelled label="Uploading scan.pdf">
            <Meter value={40} aria-label="Uploading scan.pdf" />
          </Labelled>
        ),
      },
    ],
  },
  {
    id: "visible-label",
    title: "Visible label",
    body: "Say what is measured where the reader can see it, and pass the same words as aria-label.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "The label tells the reader what 65% is a share of.",
        Specimen: () => (
          <Labelled label="Budget spent">
            <Meter value={0.65} max={1} format={percent} aria-label="Budget spent" />
          </Labelled>
        ),
      },
      {
        verdict: "dont",
        caption: "A bar and a percentage alone leave the reader to guess the subject.",
        Specimen: () => <Meter value={0.65} max={1} format={percent} aria-label="Budget spent" />,
      },
    ],
  },
  {
    id: "format",
    title: "Format",
    body: "Match format to the values in the range. With a unit format, write the limit beside the meter.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "A percent format reads a share from 0 to 1.",
        Specimen: () => (
          <Labelled label="Seats assigned">
            <Meter value={0.72} max={1} format={percent} aria-label="Seats assigned" />
          </Labelled>
        ),
      },
      {
        verdict: "dont",
        caption: "A percent format multiplies by 100, so a value of 72 reads as 7,200%.",
        Specimen: () => (
          <Labelled label="Seats assigned">
            <Meter value={72} format={percent} aria-label="Seats assigned" />
          </Labelled>
        ),
      },
      {
        verdict: "do",
        caption: "The limit in the label shows how much room is left.",
        Specimen: () => (
          <Labelled label="Storage of 50 GB">
            <Meter value={42} max={50} format={gigabytes} aria-label="Storage of 50 GB" />
          </Labelled>
        ),
      },
      {
        verdict: "dont",
        caption: "Without the limit, the reader cannot tell what a full bar holds.",
        Specimen: () => (
          <Labelled label="Storage">
            <Meter value={42} max={50} format={gigabytes} aria-label="Storage" />
          </Labelled>
        ),
      },
    ],
  },
  {
    id: "table-column",
    title: "Table column",
    body: "In a column of shares, draw a meter in each cell.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Bars let the reader find the least paid invoice without reading each number.",
        Specimen: () => <PaidTable as="meter" />,
      },
      {
        verdict: "caution",
        caption: "Percentages alone must be read one at a time to be compared.",
        Specimen: () => <PaidTable as="figure" />,
      },
    ],
  },
  {
    id: "over-the-limit",
    title: "Over the limit",
    body: "A value outside the range is drawn and read as the nearest end. When a value can pass the limit, write it as text.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Text can say how far past the limit the value is.",
        Specimen: () => <span>Storage: 62 GB used of 50 GB</span>,
      },
      {
        verdict: "dont",
        caption: "A meter given 62 of 50 GB reads 50 GB and hides the overrun.",
        Specimen: () => (
          <Labelled label="Storage of 50 GB">
            <Meter value={62} max={50} format={gigabytes} aria-label="Storage of 50 GB" />
          </Labelled>
        ),
      },
    ],
  },
]
