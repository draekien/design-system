import { Link01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { CardName, CardSubject } from "@/components/card.tsx"
import { Figure } from "@/components/figure.tsx"
import { InlineItem, InlineItemLabel } from "@/components/inline-item.tsx"
import {
  List,
  ListRowAction,
  ListRowDescription,
  ListRowId,
  ListRowLink,
  ListRowMedia,
  ListRowName,
  ListRowPeek,
  ListRowSelect,
  ListRowSubject,
} from "@/components/list.tsx"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"
import { cn } from "@/lib/cn.ts"
import { StatusDot } from "../../lockups/shared/status-dot.tsx"

export function Frame({
  label = "Invoices",
  className,
  busy,
  children,
}: {
  label?: string
  busy?: boolean
  className?: string
  children: React.ReactNode
}): React.ReactElement {
  return (
    <div className={cn("w-full min-w-0", className)}>
      <List aria-label={label} aria-busy={busy}>
        {children}
      </List>
    </div>
  )
}

export function Money({ value }: { value: number }): React.ReactElement {
  return <Figure value={value} format={{ style: "currency", currency: "AUD" }} locale="en-AU" />
}

export function State({
  name,
  fill,
}: {
  name: string
  fill: "none" | "half" | "full"
}): React.ReactElement {
  return (
    <InlineItem>
      <StatusDot fill={fill} />
      <InlineItemLabel>{name}</InlineItemLabel>
    </InlineItem>
  )
}

export function StateMedia(props: {
  name: string
  fill: "none" | "half" | "full"
}): React.ReactElement {
  return (
    <ListRowMedia>
      <PreviewCard>
        <PreviewCardTrigger>
          <State {...props} />
        </PreviewCardTrigger>
        <PreviewCardContent>
          <CardSubject>
            <CardName>{props.name}</CardName>
          </CardSubject>
        </PreviewCardContent>
      </PreviewCard>
    </ListRowMedia>
  )
}

export function RecordLink({
  code,
  name,
  description,
  media,
  children,
}: {
  code?: string
  name: string
  description?: string
  media?: React.ReactNode
  children?: React.ReactNode
}): React.ReactElement {
  return (
    <ListRowLink href={`#${code ?? "record"}`}>
      <ListRowSubject>
        {media}
        {code === undefined ? null : <ListRowId>{code}</ListRowId>}
        <ListRowName>{name}</ListRowName>
        {description === undefined ? null : <ListRowDescription>{description}</ListRowDescription>}
      </ListRowSubject>
      {children}
    </ListRowLink>
  )
}

export function Select({ checked = false }: { checked?: boolean }): React.ReactElement {
  return <ListRowSelect label="Select" shortcut="X" checked={checked} />
}

export function Peek({ expanded }: { expanded?: boolean }): React.ReactElement {
  return <ListRowPeek label="Peek" shortcut="Space" aria-expanded={expanded} />
}

export function CopyAction({ className }: { className?: string }): React.ReactElement {
  return (
    <ListRowAction label="Copy link" className={className}>
      <HugeiconsIcon icon={Link01Icon} />
    </ListRowAction>
  )
}
