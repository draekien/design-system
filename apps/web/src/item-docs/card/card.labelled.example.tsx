import { Briefcase01Icon, UserGroupIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import {
  Card,
  CardAside,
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

export function CardLabelled(): React.ReactElement {
  return (
    <div className="w-full max-w-xs">
      <Card>
        <CardSubject>
          <CardId>REC-118</CardId>
          <CardName>
            <CardLink href="#REC-118">Rotate audit log keys</CardLink>
          </CardName>
        </CardSubject>
        <CardAside>
          <InlineItem>
            <InlineItemMedia className="size-2.5 text-current">
              <span className="size-2.5 rounded-full border-(length:--status-media-ring) border-current bg-current" />
            </InlineItemMedia>
            <InlineItemLabel>Done</InlineItemLabel>
          </InlineItem>
        </CardAside>
        <CardFacts layout="labelled">
          <CardFact label="Owner">
            <PreviewCard>
              <PreviewCardTrigger className="relative z-raised min-w-0 justify-start [&_[data-slot=entity-name]]:border-b [&_[data-slot=entity-name]]:border-transparent [&:hover_[data-slot=entity-name]]:border-current">
                <Entity>
                  <EntityMedia>JL</EntityMedia>
                  <EntityName>Jonas Lindqvist</EntityName>
                </Entity>
              </PreviewCardTrigger>
              <PreviewCardContent>
                <CardSubject>
                  <span className="flex min-w-0 items-center gap-related">
                    <EntityMedia>JL</EntityMedia>
                    <CardName>Jonas Lindqvist</CardName>
                  </span>
                </CardSubject>
                <CardFacts layout="bullets">
                  <CardFact
                    label="Role"
                    icon={<HugeiconsIcon icon={Briefcase01Icon} strokeWidth={1.75} />}
                  >
                    Compliance
                  </CardFact>
                  <CardFact
                    label="Team"
                    icon={<HugeiconsIcon icon={UserGroupIcon} strokeWidth={1.75} />}
                  >
                    Platform team
                  </CardFact>
                </CardFacts>
              </PreviewCardContent>
            </PreviewCard>
          </CardFact>
          <CardFact label="Workspace">Platform</CardFact>
        </CardFacts>
      </Card>
    </div>
  )
}
