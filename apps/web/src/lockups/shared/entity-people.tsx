import { Briefcase01Icon, UserGroupIcon, UserMultipleIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/avatar.tsx"
import { CardFact, CardFacts, CardName, CardSubject } from "@/components/card.tsx"
import { Chip, ChipMedia, ChipName } from "@/components/chip.tsx"
import { Entity, EntityMedia, EntityName } from "@/components/entity.tsx"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"
import { cn } from "@/lib/cn.ts"
import type { EntityPerson } from "./entity.data.ts"
import { entityNameLine } from "./lockup.styles.ts"

function shapeOf(entity: EntityPerson): "circle" | "square" {
  return entity.person.kind === "team" ? "square" : "circle"
}

function EntityPicture({
  entity,
  initials = entity.person.initials,
}: {
  entity: EntityPerson
  initials?: string
}) {
  return entity.photo === null ? (
    initials
  ) : (
    <>
      <AvatarImage src={entity.photo} alt="" />
      <AvatarFallback>{initials}</AvatarFallback>
    </>
  )
}

/** The entity's 24px avatar, then its name. */
export function EntityValue({ entity }: { entity: EntityPerson }): React.ReactElement {
  return (
    <Entity>
      <EntityMedia shape={shapeOf(entity)} seed={entity.person.id}>
        <EntityPicture entity={entity} />
      </EntityMedia>
      <EntityName>{entity.person.name}</EntityName>
    </Entity>
  )
}

const iconProps = { strokeWidth: 1.75 } as const

/** The hover card's content: the avatar and name, then the role or member count, then the team. */
export function EntityCard({ entity }: { entity: EntityPerson }): React.ReactElement {
  const { person } = entity
  const [summaryLabel, summaryIcon] =
    person.kind === "team" ? ["Members", UserMultipleIcon] : ["Role", Briefcase01Icon]
  return (
    <>
      <CardSubject>
        <span className="flex min-w-0 items-center gap-related">
          <EntityMedia shape={shapeOf(entity)} seed={entity.person.id}>
            <EntityPicture entity={entity} />
          </EntityMedia>
          <CardName>{person.name}</CardName>
        </span>
      </CardSubject>
      <CardFacts layout="bullets">
        <CardFact label={summaryLabel} icon={<HugeiconsIcon icon={summaryIcon} {...iconProps} />}>
          {person.summary}
        </CardFact>
        {entity.team === null ? null : (
          <CardFact label="Team" icon={<HugeiconsIcon icon={UserGroupIcon} {...iconProps} />}>
            {entity.team}
          </CardFact>
        )}
      </CardFacts>
    </>
  )
}

const linkRing =
  "relative focus-visible:z-raised focus-visible:outline-2 focus-visible:outline-ring"

function EntityPreview({
  entity,
  render,
  anchor,
  className,
  children,
}: {
  entity: EntityPerson
  render?: React.ReactElement
  anchor?: number
  className: string
  children: React.ReactNode
}) {
  const link = render !== undefined
  return (
    <PreviewCard>
      <PreviewCardTrigger
        {...(link ? { render } : {})}
        data-anchor={anchor}
        className={cn(link && linkRing, className)}
      >
        {children}
      </PreviewCardTrigger>
      <PreviewCardContent sideOffset={link ? 6 : undefined}>
        <EntityCard entity={entity} />
      </PreviewCardContent>
    </PreviewCard>
  )
}

/**
 * An entity outside any row or card link: a link to its profile that opens its hover card 300ms
 * after hover, or on focus.
 */
export function EntityLink({
  entity,
  anchor,
}: {
  entity: EntityPerson
  anchor?: number
}): React.ReactElement {
  return (
    <EntityPreview
      entity={entity}
      render={<a href={entity.person.profileUrl} />}
      anchor={anchor}
      className={cn(
        "justify-start rounded-sm pe-1 pointer-coarse:min-h-hit-coarse",
        entityNameLine
      )}
    >
      <EntityValue entity={entity} />
    </EntityPreview>
  )
}

/**
 * An entity inside a row or card link: not focusable, so the row stays one tab stop; it opens its
 * hover card 300ms after hover. `raised` lifts it above a card's full-card link.
 */
export function EntityTrigger({
  entity,
  raised = false,
}: {
  entity: EntityPerson
  raised?: boolean
}): React.ReactElement {
  return (
    <EntityPreview
      entity={entity}
      className={cn("min-w-0 justify-start", entityNameLine, raised && "relative z-raised")}
    >
      <EntityValue entity={entity} />
    </EntityPreview>
  )
}

const sentenceChip =
  "h-auto items-baseline align-baseline pl-px pe-1.5 leading-4.5 has-data-[slot=avatar]:pl-px [&_[data-slot=chip-name]]:-mb-px [&_[data-slot=chip-name]]:border-b [&_[data-slot=chip-name]]:border-transparent [&:hover_[data-slot=chip-name]]:border-current"

/**
 * An entity inside running text: a 20px chip whose name sits on the text's baseline, holding a 16px
 * avatar, square for a team. It links to the profile and opens the hover card.
 */
export function EntityChip({
  entity,
  anchor,
}: {
  entity: EntityPerson
  anchor?: number
}): React.ReactElement {
  const shape = shapeOf(entity)
  return (
    <EntityPreview
      entity={entity}
      render={<a href={entity.person.profileUrl} />}
      anchor={anchor}
      className={cn(
        "-my-0.5 inline-flex min-h-0 min-w-0 max-w-full align-baseline before:absolute before:inset-x-0 before:top-1/2 before:h-hit-min before:-translate-y-1/2 before:content-['']",
        shape === "square" ? "rounded-sm" : "rounded-full"
      )}
    >
      <Chip shape={shape === "square" ? "badge" : "pill"} className={sentenceChip}>
        <ChipMedia className="self-center">
          <Avatar shape={shape} seed={entity.person.id}>
            <EntityPicture entity={entity} initials={entity.person.initials.slice(0, 1)} />
          </Avatar>
        </ChipMedia>
        <ChipName>{entity.person.name}</ChipName>
      </Chip>
    </EntityPreview>
  )
}
