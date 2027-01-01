import type * as React from "react"
import { CardName, CardSubject } from "@/components/card.tsx"
import { InlineItem, InlineItemLabel, InlineItemMedia } from "@/components/inline-item.tsx"
import {
  List,
  ListRow,
  ListRowLink,
  ListRowMedia,
  ListRowName,
  ListRowSubject,
} from "@/components/list.tsx"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"

export function InlineItemInRow(): React.ReactElement {
  return (
    <div className="w-full max-w-md">
      <List aria-label="Records">
        <ListRow>
          <ListRowLink href="#REC-104">
            <ListRowSubject>
              <ListRowMedia>
                <PreviewCard>
                  <PreviewCardTrigger>
                    <InlineItem>
                      <InlineItemMedia className="size-2.5 text-current">
                        <span className="size-2.5 rounded-full border-(length:--status-media-ring) border-current bg-[linear-gradient(90deg,currentColor_50%,transparent_50%)]" />
                      </InlineItemMedia>
                      <InlineItemLabel>In review</InlineItemLabel>
                    </InlineItem>
                  </PreviewCardTrigger>
                  <PreviewCardContent>
                    <CardSubject>
                      <CardName>In review</CardName>
                    </CardSubject>
                  </PreviewCardContent>
                </PreviewCard>
              </ListRowMedia>
              <ListRowName>Quarterly access review</ListRowName>
            </ListRowSubject>
          </ListRowLink>
        </ListRow>
      </List>
    </div>
  )
}
