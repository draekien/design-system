import { Briefcase01Icon, Calendar03Icon, UserGroupIcon } from "@hugeicons/core-free-icons"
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
  CardName,
  CardSubject,
} from "@/components/card.tsx"
import { Entity, EntityMedia, EntityName } from "@/components/entity.tsx"
import { InlineItem, InlineItemLabel, InlineItemMedia } from "@/components/inline-item.tsx"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"

export function CardIndexTab(): React.ReactElement {
  return (
    <div className="w-full max-w-xs pt-6">
      <Card className="*:self-baseline">
        <CardSubject>
          <CardId className="absolute start-3 bottom-full flex h-6 translate-y-px items-center rounded-t-sm border border-b-0 bg-card px-2 group-has-[[data-slot=card-link]:focus-visible]/card:border-ring/40">
            REC-104
          </CardId>
          <CardName>
            <CardLink href="#REC-104">Quarterly access review</CardLink>
          </CardName>
          <CardDescription>Billing</CardDescription>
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
          <CardFact label="Due" narrow="hide">
            <InlineItem size="sm">
              <InlineItemMedia>
                <HugeiconsIcon icon={Calendar03Icon} />
              </InlineItemMedia>
              <InlineItemLabel>
                <span aria-hidden="true">Due </span>22 Oct 2026
              </InlineItemLabel>
            </InlineItem>
          </CardFact>
        </CardFacts>
      </Card>
    </div>
  )
}
