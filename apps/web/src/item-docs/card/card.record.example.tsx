import { Briefcase01Icon, Folder01Icon, UserGroupIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import {
  Card,
  CardAside,
  CardDescription,
  CardFact,
  CardFacts,
  CardId,
  CardLink,
  CardMedia,
  CardName,
  CardSubject,
} from "@/components/card.tsx"
import { Entity, EntityMedia, EntityName } from "@/components/entity.tsx"
import { InlineItem, InlineItemLabel, InlineItemMedia } from "@/components/inline-item.tsx"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"

export function CardRecord(): React.ReactElement {
  return (
    <div className="w-full max-w-xs">
      <Card>
        <CardSubject>
          <CardMedia kind="missing" reason="No picture" />
          <CardId>REC-104</CardId>
          <CardName>
            <CardLink href="#REC-104">Quarterly access review</CardLink>
          </CardName>
          <CardDescription more="Confirms who can reach the billing workspace before the audit closes.">
            Billing
          </CardDescription>
        </CardSubject>
        <CardAside>
          <InlineItem>
            <InlineItemMedia className="size-2.5 text-current">
              <span className="size-2.5 rounded-full border-(length:--status-media-ring) border-current bg-[linear-gradient(90deg,currentColor_50%,transparent_50%)]" />
            </InlineItemMedia>
            <InlineItemLabel>In review</InlineItemLabel>
          </InlineItem>
        </CardAside>
        <CardFacts>
          <CardFact label="Owner">
            <PreviewCard>
              <PreviewCardTrigger className="relative z-raised min-w-0 justify-start [&_[data-slot=entity-name]]:border-b [&_[data-slot=entity-name]]:border-transparent [&:hover_[data-slot=entity-name]]:border-current">
                <Entity>
                  <EntityMedia>MO</EntityMedia>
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
          <CardFact label="Workspace" narrow="hide">
            <InlineItem size="sm">
              <InlineItemMedia>
                <HugeiconsIcon icon={Folder01Icon} />
              </InlineItemMedia>
              <InlineItemLabel>Security</InlineItemLabel>
            </InlineItem>
          </CardFact>
        </CardFacts>
      </Card>
    </div>
  )
}
