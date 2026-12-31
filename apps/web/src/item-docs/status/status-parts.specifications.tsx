import type * as React from "react"
import { CardName, CardSubject } from "@/components/card.tsx"
import {
  List,
  ListRow,
  ListRowLink,
  ListRowMedia,
  ListRowName,
  ListRowSubject,
} from "@/components/list.tsx"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"
import {
  Status,
  StatusDescription,
  StatusMedia,
  type StatusMediaProps,
  StatusName,
} from "@/components/status.tsx"

export function State({
  fill,
  name,
  description,
  className,
}: {
  fill: StatusMediaProps["fill"]
  name: string
  description?: string
  className?: string
}): React.ReactElement {
  return (
    <Status className={className}>
      <StatusMedia fill={fill} />
      <StatusName>{name}</StatusName>
      {description === undefined ? null : <StatusDescription>{description}</StatusDescription>}
    </Status>
  )
}

export function DotRow({
  fill,
  state,
  record,
  card = false,
}: {
  fill: StatusMediaProps["fill"]
  state: string
  record: string
  card?: boolean
}): React.ReactElement {
  const status = <State fill={fill} name={state} />
  return (
    <List aria-label={`Records, ${record}`} className="w-full">
      <ListRow>
        <ListRowLink href={`#${record.replaceAll(" ", "-")}`}>
          <ListRowSubject>
            <ListRowMedia>
              {card ? (
                <PreviewCard>
                  <PreviewCardTrigger>{status}</PreviewCardTrigger>
                  <PreviewCardContent>
                    <CardSubject>
                      <CardName>{state}</CardName>
                    </CardSubject>
                  </PreviewCardContent>
                </PreviewCard>
              ) : (
                status
              )}
            </ListRowMedia>
            <ListRowName>{record}</ListRowName>
          </ListRowSubject>
        </ListRowLink>
      </ListRow>
    </List>
  )
}
