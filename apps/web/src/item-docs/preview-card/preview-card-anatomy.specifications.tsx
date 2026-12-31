import type * as React from "react"
import { Card, CardAside, CardDescription, CardName, CardSubject } from "@/components/card.tsx"
import { PreviewCard, PreviewCardTrigger } from "@/components/preview-card.tsx"
import { cn } from "@/lib/cn.ts"
import { linkHit } from "../../lockups/shared/lockup.styles.ts"
import { AnatomyContainer, AnatomyPart } from "../../playground/anatomy.tsx"
import { InPlaceCard } from "./preview-card-open.specifications.tsx"

export function PreviewCardAnatomy(): React.ReactElement {
  return (
    <div className="relative flex h-32 w-60 max-w-full items-end justify-end">
      <PreviewCard open>
        <AnatomyPart n={1} side="down" className="h-6 sm:h-6">
          <PreviewCardTrigger>INV-2041</PreviewCardTrigger>
        </AnatomyPart>
        <InPlaceCard
          side="top"
          align="end"
          render={(props) => (
            <AnatomyContainer n={2}>
              <Card {...props} data-anatomy-box />
            </AnatomyContainer>
          )}
        >
          <CardAside>
            <AnatomyPart n={5} side="up" className="h-6 sm:h-6">
              <a
                href="#invoices"
                className={cn(
                  linkHit,
                  "border-transparent border-b font-medium text-xs hover:border-current"
                )}
              >
                Open
              </a>
            </AnatomyPart>
          </CardAside>
          <CardSubject className="items-start">
            <AnatomyPart n={3} side="up" className="h-5 sm:h-5">
              <CardName>INV-2041</CardName>
            </AnatomyPart>
            <AnatomyPart n={4} side="down" className="mt-1 h-4 sm:h-4">
              <CardDescription>Bluegum Health</CardDescription>
            </AnatomyPart>
          </CardSubject>
        </InPlaceCard>
      </PreviewCard>
    </div>
  )
}
