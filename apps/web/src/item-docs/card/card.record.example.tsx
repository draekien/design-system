import { Briefcase01Icon, Folder01Icon, UserGroupIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { Bullet, BulletLabel, BulletMedia } from "@/components/bullet.tsx"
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
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"
import { Status, StatusMedia, StatusName } from "@/components/status.tsx"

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
          <Status>
            <StatusMedia fill="half" />
            <StatusName>In review</StatusName>
          </Status>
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
            <Bullet>
              <BulletMedia>
                <HugeiconsIcon icon={Folder01Icon} />
              </BulletMedia>
              <BulletLabel>Security</BulletLabel>
            </Bullet>
          </CardFact>
        </CardFacts>
      </Card>
    </div>
  )
}
