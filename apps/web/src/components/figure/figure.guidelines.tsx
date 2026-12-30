import { Figure } from "@/components/figure.tsx"
import type { Guidelines } from "../guideline.ts"
import { amounts, aud, hours } from "./figure-data.ts"
import { AmountTable, BalanceList, Figures, Ragged } from "./figure-parts.guidelines.tsx"

export const figureGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Use Figure for a quantity the reader compares, such as an amount, a count or a percentage. Write codes and reference numbers as text.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Amounts in Figure end on one edge, so the largest is found at a glance.",
        Specimen: () => <Figures entries={amounts} format={aud} />,
      },
      {
        verdict: "dont",
        caption:
          "Amounts written after each name start in different places and are slow to compare.",
        Specimen: Ragged,
      },
      {
        verdict: "do",
        caption: "Write a reference number as text.",
        Specimen: () => <span>Invoice 2041</span>,
      },
      {
        verdict: "dont",
        caption: "Figure groups the digits of a reference number as if it were a quantity.",
        Specimen: () => (
          <span>
            Invoice <Figure value={2041} />
          </span>
        ),
      },
    ],
  },
  {
    id: "units",
    title: "Units",
    body: "Name the unit of every figure. Pass it in format, or name it once in the column header.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "A unit format keeps the unit beside the number.",
        Specimen: () => (
          <span>
            Attachment{" "}
            <Figure value={48.2} format={{ style: "unit", unit: "megabyte" }} locale="en-AU" />
          </span>
        ),
      },
      {
        verdict: "dont",
        caption: "A bare number leaves the reader to guess its unit.",
        Specimen: () => (
          <span>
            Attachment <Figure value={48.2} locale="en-AU" />
          </span>
        ),
      },
    ],
  },
  {
    id: "decimal-places",
    title: "Decimal places",
    body: "Give every figure in a column the same number of decimal places. Set minimumFractionDigits and maximumFractionDigits to the same number when the format does not fix it.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Equal decimal places line up the decimal points.",
        Specimen: () => (
          <Figures
            entries={hours}
            format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
          />
        ),
      },
      {
        verdict: "dont",
        caption: "Mixed decimal places put digits of different size under each other.",
        Specimen: () => <Figures entries={hours} />,
      },
    ],
  },
  {
    id: "table-alignment",
    title: "Table alignment",
    body: "In a table, align a column of figures and its header to the end.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "End-aligned figures put units under units and thousands under thousands.",
        Specimen: () => <AmountTable align="end" />,
      },
      {
        verdict: "dont",
        caption: "Start-aligned figures make a longer number harder to tell from a shorter one.",
        Specimen: () => <AmountTable align="start" />,
      },
    ],
  },
  {
    id: "narrow-space",
    title: "Narrow space",
    body: "A ButtonAddon and an abbreviated list, table or card fact draw the compact form. Abbreviate only where a rounded value is enough.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Keep the full amount when the reader checks it against a payment.",
        Specimen: () => <BalanceList narrow="keep" />,
      },
      {
        verdict: "caution",
        caption: "Compact amounts round, so two different balances can read the same.",
        Specimen: () => <BalanceList narrow="abbreviate" />,
      },
    ],
  },
]
