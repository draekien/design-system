import * as React from "react"
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/avatar.tsx"
import { CardDescription, CardName, CardSubject } from "@/components/card.tsx"
import { Entity, EntityDescription, EntityMedia, EntityName } from "@/components/entity.tsx"
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/components/popover.tsx"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"
import { cn } from "@/lib/cn.ts"
import { entityNameLine } from "../shared/lockup.styles.ts"

const assignee = { id: "usr_1015", initials: "JL", name: "Jonas Lindqvist", summary: "Compliance" }

const watchers = [
  { id: "usr_1000", initials: "MO", name: "Mira Okafor", summary: "Security lead" },
  { id: "usr_1014", initials: "AR", name: "Aisha Rahman", summary: "Procurement" },
  { id: "usr_1003", initials: "SD", name: "Sofia Duarte", summary: "Platform" },
  { id: "usr_1027", initials: "KT", name: "Kenji Takahashi", summary: "Support" },
  { id: "usr_1085", initials: "NB", name: "Nadia Benali", summary: "Finance" },
]

export function AvatarPeople(): React.ReactElement {
  const titleId = React.useId()
  return (
    <section
      aria-labelledby={titleId}
      className="flex w-80 max-w-full flex-col gap-related text-sm"
    >
      <h2 id={titleId} className="font-semibold text-sm">
        People
      </h2>
      <dl className="grid grid-cols-[max-content_minmax(0,1fr)] items-center gap-x-related [&_dd]:flex [&_dd]:min-h-8 [&_dd]:min-w-0 [&_dd]:items-center [&_dt]:font-medium [&_dt]:text-muted-foreground [&_dt]:text-xs">
        <dt>Assignee</dt>
        <dd>
          <PreviewCard>
            <PreviewCardTrigger
              render={<a href="#jonas-lindqvist" />}
              className={cn("focus-ring justify-start rounded-sm", entityNameLine)}
            >
              <Entity>
                <EntityMedia seed={assignee.id}>{assignee.initials}</EntityMedia>
                <EntityName>{assignee.name}</EntityName>
              </Entity>
            </PreviewCardTrigger>
            <PreviewCardContent>
              <CardSubject>
                <CardName>{assignee.name}</CardName>
                <CardDescription>{assignee.summary}</CardDescription>
              </CardSubject>
            </PreviewCardContent>
          </PreviewCard>
        </dd>
        <dt>Watchers</dt>
        <dd>
          <Popover>
            <AvatarGroup
              size="lg"
              label={`${watchers.length} watchers`}
              render={<PopoverTrigger openOnHover delay={300} />}
            >
              {watchers.map((watcher) => (
                <Avatar key={watcher.initials} seed={watcher.id}>
                  <AvatarFallback>{watcher.initials}</AvatarFallback>
                </Avatar>
              ))}
            </AvatarGroup>
            <PopoverContent>
              <PopoverTitle>Watchers · {watchers.length}</PopoverTitle>
              <ul className="flex flex-col">
                {watchers.map((watcher) => (
                  <li key={watcher.initials} className="flex min-h-7 items-center">
                    <Entity>
                      <EntityMedia seed={watcher.id}>{watcher.initials}</EntityMedia>
                      <EntityName>{watcher.name}</EntityName>
                      <EntityDescription>{watcher.summary}</EntityDescription>
                    </Entity>
                  </li>
                ))}
              </ul>
            </PopoverContent>
          </Popover>
        </dd>
      </dl>
    </section>
  )
}
