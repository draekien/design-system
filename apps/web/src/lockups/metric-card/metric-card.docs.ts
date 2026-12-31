import { cardDocs } from "../../item-docs/card/card.docs.ts"
import { type LockupDocs, requireSource } from "../../item-docs/item-docs.ts"
import { MetricCardCompact } from "./metric-card.compact.example.tsx"
import { MetricCardZeroBase } from "./metric-card.zero-base.example.tsx"

const sources = import.meta.glob<string>("./metric-card.{compact,zero-base}.example.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const metricCardDocs: LockupDocs = {
  kind: "lockup",
  usage: {
    imports: `import {
  Card,
  CardAside,
  CardDescription,
  CardFact,
  CardFacts,
  CardName,
  CardSubject,
} from "@/components/card"
import { Figure } from "@/components/figure"`,
    code: `<Card render={<section aria-label="Outstanding" />}>
  <CardFacts>
    <CardFact label="Amount">
      <Figure value={9560.74} format={{ style: "currency", currency: "AUD" }} className="ms-0 text-display" />
    </CardFact>
  </CardFacts>
  <CardAside>
    <CardFacts>
      <CardFact label="Change">
        <Figure value={0.069} format={{ style: "percent", signDisplay: "exceptZero" }} />
      </CardFact>
    </CardFacts>
  </CardAside>
  <CardSubject>
    <CardName>Outstanding</CardName>
    <CardDescription>Unpaid on sent invoices, AUD</CardDescription>
  </CardSubject>
</Card>`,
    description:
      "Put the figure first, its change in CardAside, then the name and unit. Lay metric cards in a row with gap-related between them.",
  },
  composition: {
    name: "Metrics",
    item: null,
    children: [{ ...cardDocs.composition, item: "card" }],
  },
  examples: [
    {
      name: "metric-card-compact",
      title: "Compact figure",
      description: "Use when a figure is too long to read at a glance.",
      Preview: MetricCardCompact,
      source: requireSource(sources, "./metric-card.compact.example.tsx"),
    },
    {
      name: "metric-card-zero-base",
      title: "Zero base",
      description: "Use when last month's figure was zero, so no change can be computed.",
      Preview: MetricCardZeroBase,
      source: requireSource(sources, "./metric-card.zero-base.example.tsx"),
    },
  ],
}
