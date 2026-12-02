import type * as React from "react"
import { CardFact, CardFacts, CardName, CardSubject } from "@/components/card.tsx"
import { Entity, EntityMedia, EntityName } from "@/components/entity.tsx"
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

export function EntityInRow(): React.ReactElement {
  return (
    <div className="w-full max-w-lg">
      <List aria-label="Records">
        <ListRow value="REC-104">
          <ListRowLink href="#REC-104">
            <ListRowSubject>
              <ListRowId>REC-104</ListRowId>
              <ListRowName>Quarterly access review</ListRowName>
            </ListRowSubject>
            <ListRowFact>
              <PreviewCard>
                <PreviewCardTrigger className="min-w-0 justify-start">
                  <Entity>
                    <EntityMedia>MO</EntityMedia>
                    <EntityName>Mira Okafor</EntityName>
                  </Entity>
                </PreviewCardTrigger>
                <PreviewCardContent>
                  <CardSubject>
                    <CardName>Mira Okafor</CardName>
                  </CardSubject>
                  <CardFacts layout="labelled">
                    <CardFact label="Role">Security lead</CardFact>
                    <CardFact label="Team">Security team</CardFact>
                  </CardFacts>
                </PreviewCardContent>
              </PreviewCard>
            </ListRowFact>
          </ListRowLink>
        </ListRow>
      </List>
    </div>
  )
}
