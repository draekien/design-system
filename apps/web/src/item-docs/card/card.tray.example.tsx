import { Briefcase01Icon, UserGroupIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import {
  Card,
  CardDescription,
  CardFact,
  CardFacts,
  CardId,
  CardLink,
  CardName,
  CardSubject,
} from "@/components/card.tsx"
import { Entity, EntityMedia, EntityName } from "@/components/entity.tsx"
import { InlineItem, InlineItemLabel, InlineItemMedia } from "@/components/inline-item.tsx"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"

export function CardTray(): React.ReactElement {
  return (
    <div className="w-full max-w-xs">
      <Card className="gap-0 rounded-xl bg-muted p-1 before:rounded-xl">
        <CardSubject className="rounded-lg bg-card p-3 inset-ring inset-ring-border group-hover/card:bg-linear-to-b group-has-[[data-slot=card-link]:focus-visible]/card:bg-linear-to-b from-foreground/4 to-foreground/4">
          <CardId>REC-104</CardId>
          <CardName>
            <CardLink href="#REC-104" className="after:rounded-xl">
              Quarterly access review
            </CardLink>
          </CardName>
          <CardDescription>Billing</CardDescription>
        </CardSubject>
        <CardFacts layout="labelled" className="px-3 py-2">
          <CardFact label="Status">
            <InlineItem>
              <InlineItemMedia className="size-2.5 text-current">
                <span className="size-2.5 rounded-full border-(length:--status-media-ring) border-current bg-[linear-gradient(90deg,currentColor_50%,transparent_50%)]" />
              </InlineItemMedia>
              <InlineItemLabel>In review</InlineItemLabel>
            </InlineItem>
          </CardFact>
          <CardFact label="Owner">
            <PreviewCard>
              <PreviewCardTrigger className="relative z-raised min-w-0 justify-start [&_[data-slot=entity-name]]:border-b [&_[data-slot=entity-name]]:border-transparent [&:hover_[data-slot=entity-name]]:border-current">
                <Entity>
                  <EntityMedia className="bg-card">MO</EntityMedia>
                  <EntityName>Mira Okafor</EntityName>
                </Entity>
              </PreviewCardTrigger>
              <PreviewCardContent>
                <CardSubject>
                  <span className="flex min-w-0 items-center gap-related">
                    <EntityMedia>MO</EntityMedia>
                    <CardName>Mira Okafor</CardName>
                  </span>
                </CardSubject>
                <CardFacts layout="bullets">
                  <CardFact
                    label="Role"
                    icon={<HugeiconsIcon icon={Briefcase01Icon} strokeWidth={1.75} />}
                  >
                    Security lead
                  </CardFact>
                  <CardFact
                    label="Team"
                    icon={<HugeiconsIcon icon={UserGroupIcon} strokeWidth={1.75} />}
                  >
                    Security team
                  </CardFact>
                </CardFacts>
              </PreviewCardContent>
            </PreviewCard>
          </CardFact>
          <CardFact label="Due">22 Oct 2026</CardFact>
        </CardFacts>
      </Card>
    </div>
  )
}
