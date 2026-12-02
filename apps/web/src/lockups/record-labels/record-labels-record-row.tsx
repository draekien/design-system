import type * as React from "react"
import { CardDescription, CardName, CardSubject } from "@/components/card.tsx"
import { Chip, ChipMore, ChipName } from "@/components/chip.tsx"
import {
  List,
  ListRow,
  ListRowFact,
  ListRowId,
  ListRowLink,
  ListRowName,
  ListRowSubject,
} from "@/components/list.tsx"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"

const labels = [
  { name: "Security", description: "Access, secrets and the controls around them" },
  { name: "Audit", description: "Evidence an external auditor asks for" },
  { name: "Identity", description: "Accounts, roles and sign-in" },
] as const

const rest = labels.slice(2)

export function ChipRecordRow(): React.ReactElement {
  return (
    <List aria-label="Policy records" className="w-full">
      <ListRow value="REC-104">
        <ListRowLink href="#REC-104">
          <ListRowSubject>
            <ListRowId>REC-104</ListRowId>
            <ListRowName>Quarterly access review</ListRowName>
          </ListRowSubject>
          <ListRowFact>
            <span className="flex min-w-0 items-center gap-related">
              <span className="sr-only">Labels:</span>
              {labels.slice(0, 2).map((label) => (
                <PreviewCard key={label.name}>
                  <PreviewCardTrigger>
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
                values={rest.map((label) => label.name)}
                noun={{ one: "label", other: "labels" }}
              />
            </span>
          </ListRowFact>
        </ListRowLink>
      </ListRow>
    </List>
  )
}
