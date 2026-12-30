import type * as React from "react"
import { AvatarFallback, AvatarImage, type AvatarProps } from "@/components/avatar.tsx"
import { CardName, CardSubject } from "@/components/card.tsx"
import { Entity, EntityDescription, EntityMedia, EntityName } from "@/components/entity.tsx"
import {
  List,
  ListRow,
  ListRowLink,
  ListRowMedia,
  ListRowName,
  ListRowSubject,
} from "@/components/list.tsx"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"

const portrait =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" fill="#d4d4d8"/><circle cx="24" cy="19" r="8" fill="#71717a"/><path d="M8 46c2-9 8-14 16-14s14 5 16 14z" fill="#71717a"/></svg>'
  )

export function Named({
  name,
  initials,
  description,
  shape,
  size,
  seed,
  className,
}: {
  name: string
  initials: string
  description?: string
  shape?: AvatarProps["shape"]
  size?: AvatarProps["size"]
  seed?: string
  className?: string
}): React.ReactElement {
  return (
    <Entity className={className}>
      <EntityMedia shape={shape} size={size} seed={seed}>
        {initials}
      </EntityMedia>
      <EntityName>{name}</EntityName>
      {description === undefined ? null : <EntityDescription>{description}</EntityDescription>}
    </Entity>
  )
}

export function Pictured(): React.ReactElement {
  return (
    <Entity>
      <EntityMedia>
        <AvatarImage src={portrait} alt="" />
        <AvatarFallback>MO</AvatarFallback>
      </EntityMedia>
      <EntityName>Mira Okafor</EntityName>
    </Entity>
  )
}

export function MediaRow({
  name,
  initials,
  record,
  card = false,
}: {
  name: string
  initials: string
  record: string
  card?: boolean
}): React.ReactElement {
  const entity = <Named name={name} initials={initials} />
  return (
    <List aria-label={`Records, ${record}`} className="w-full">
      <ListRow>
        <ListRowLink href={`#${record}`}>
          <ListRowSubject>
            <ListRowMedia>
              {card ? (
                <PreviewCard>
                  <PreviewCardTrigger>{entity}</PreviewCardTrigger>
                  <PreviewCardContent>
                    <CardSubject>
                      <CardName>{name}</CardName>
                    </CardSubject>
                  </PreviewCardContent>
                </PreviewCard>
              ) : (
                entity
              )}
            </ListRowMedia>
            <ListRowName>{record}</ListRowName>
          </ListRowSubject>
        </ListRowLink>
      </ListRow>
    </List>
  )
}

export function Lines({ children }: { children: React.ReactNode }): React.ReactElement {
  return <div className="flex min-w-0 max-w-full flex-col items-start gap-related">{children}</div>
}
