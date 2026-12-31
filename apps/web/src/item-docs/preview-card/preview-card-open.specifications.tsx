import * as React from "react"
import { CardAside, CardDescription, CardName, CardSubject } from "@/components/card.tsx"
import { Entity, EntityMedia, EntityName } from "@/components/entity.tsx"
import {
  PreviewCard,
  PreviewCardContent,
  type PreviewCardContentProps,
  PreviewCardTrigger,
} from "@/components/preview-card.tsx"
import { cn } from "@/lib/cn.ts"

const pinned = { side: "none", align: "none", fallbackAxisSide: "none" } as const

export function InPlaceCard({
  children,
  render,
  side,
  align,
}: Pick<PreviewCardContentProps, "children" | "render" | "side" | "align">): React.ReactElement {
  const [node, setNode] = React.useState<HTMLDivElement | null>(null)
  return (
    <div ref={setNode}>
      {node === null ? null : (
        <PreviewCardContent
          container={node}
          collisionAvoidance={pinned}
          side={side}
          align={align}
          {...(render === undefined ? {} : { render })}
        >
          {children}
        </PreviewCardContent>
      )}
    </div>
  )
}

export function OpenPreview({
  trigger,
  children,
  className,
  side,
  align,
}: {
  trigger: React.ReactNode
  children: React.ReactNode
  className?: string
  side?: PreviewCardContentProps["side"]
  align?: PreviewCardContentProps["align"]
}): React.ReactElement {
  return (
    <div
      className={cn(
        "relative flex w-60 max-w-full items-start",
        side === "top" && "items-end",
        align === "end" && "justify-end",
        className
      )}
    >
      <PreviewCard open>
        <PreviewCardTrigger>{trigger}</PreviewCardTrigger>
        <InPlaceCard side={side} align={align}>
          {children}
        </InPlaceCard>
      </PreviewCard>
    </div>
  )
}

export function Person({ initials, name }: { initials: string; name: string }): React.ReactElement {
  return (
    <Entity className="text-sm">
      <EntityMedia>{initials}</EntityMedia>
      <EntityName>{name}</EntityName>
    </Entity>
  )
}

export function PersonDetails({
  name,
  description,
  link,
}: {
  name: string
  description: string
  link?: string
}): React.ReactElement {
  return (
    <>
      {link === undefined ? null : (
        <CardAside>
          <a href="#people">{link}</a>
        </CardAside>
      )}
      <CardSubject>
        <CardName>{name}</CardName>
        <CardDescription>{description}</CardDescription>
      </CardSubject>
    </>
  )
}
