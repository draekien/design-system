import type * as React from "react"
import { CardDescription, CardName, CardSubject } from "@/components/card.tsx"
import { Chip, ChipMore, ChipName } from "@/components/chip.tsx"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"

const labels = [
  { name: "Incident", description: "Follow-up work after an outage" },
  { name: "Security", description: "Access, secrets and the controls around them" },
  { name: "Audit", description: "Evidence an external auditor asks for" },
  { name: "Compliance", description: "Obligations from a law or a contract" },
] as const

const shown = labels.slice(0, 2)
const rest = labels.slice(2)

export function ChipLabels(): React.ReactElement {
  return (
    <span className="flex items-center gap-related">
      <span className="sr-only">Labels:</span>
      {shown.map((label) => (
        <PreviewCard key={label.name}>
          <PreviewCardTrigger tabIndex={0} className="rounded-full">
            <Chip>
              <ChipName>{label.name}</ChipName>
            </Chip>
          </PreviewCardTrigger>
          <PreviewCardContent>
            <CardSubject>
              <CardName>{label.name}</CardName>
              <CardDescription>{label.description}</CardDescription>
            </CardSubject>
          </PreviewCardContent>
        </PreviewCard>
      ))}
      <ChipMore
        tabIndex={0}
        values={rest.map((label) => label.name)}
        noun={{ one: "label", other: "labels" }}
      />
    </span>
  )
}
