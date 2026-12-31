import { MoreVerticalIcon, PinIcon, UserGroupIcon, UserIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import type * as React from "react"
import {
  Card,
  CardAction,
  CardAside,
  CardDescription,
  CardFact,
  type CardFactProps,
  CardFacts,
  type CardFactsProps,
  CardId,
  CardLink,
  CardName,
  CardSubject,
} from "@/components/card.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"
import { cn } from "@/lib/cn.ts"

export function Frame({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}): React.ReactElement {
  return <div className={cn("w-64 min-w-0 max-w-full", className)}>{children}</div>
}

export function Subject({
  record = "INV-2041",
  name = "Annual license",
  linkClassName,
}: {
  record?: string
  name?: string
  linkClassName?: string
}): React.ReactElement {
  return (
    <CardSubject>
      <CardId>{record}</CardId>
      <CardName>
        <CardLink href={`#${record}`} className={linkClassName}>
          {name}
        </CardLink>
      </CardName>
    </CardSubject>
  )
}

export function IconAction({
  label,
  icon,
  shown = false,
  className,
}: {
  label: string
  icon: IconSvgElement
  shown?: boolean
  className?: string
}): React.ReactElement {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <CardAction
            aria-label={label}
            className={className}
            {...(shown && { "data-popup-open": "" })}
          />
        }
      >
        <HugeiconsIcon icon={icon} strokeWidth={1.75} aria-hidden="true" />
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

export function PinAndMore({
  shown = true,
  pinClassName,
}: {
  shown?: boolean
  pinClassName?: string
}): React.ReactElement {
  return (
    <>
      <IconAction label="Pin" icon={PinIcon} shown={shown} className={pinClassName} />
      <IconAction label="Show actions" icon={MoreVerticalIcon} />
    </>
  )
}

export function ActionCard({
  shown,
  className,
  linkClassName,
  pinClassName,
}: {
  shown: boolean
  className?: string
  linkClassName?: string
  pinClassName?: string
}): React.ReactElement {
  return (
    <Frame>
      <Card className={className}>
        <Subject linkClassName={linkClassName} />
        <CardAside actions={<PinAndMore shown={shown} pinClassName={pinClassName} />} />
      </Card>
    </Frame>
  )
}

export function FactsCard({
  layout,
}: {
  layout: NonNullable<CardFactsProps["layout"]>
}): React.ReactElement {
  return (
    <Frame>
      <Card>
        <CardFacts layout={layout}>
          <CardFact label="Owner" icon={<HugeiconsIcon icon={UserIcon} strokeWidth={1.75} />}>
            Priya Shah
          </CardFact>
          <CardFact label="Team" icon={<HugeiconsIcon icon={UserGroupIcon} strokeWidth={1.75} />}>
            Finance team
          </CardFact>
        </CardFacts>
      </Card>
    </Frame>
  )
}

export function MediaCard({ children }: { children: React.ReactNode }): React.ReactElement {
  return (
    <Frame className="max-w-56">
      <Card>
        <CardSubject>
          {children}
          <CardId>INV-2041</CardId>
          <CardName>Annual license</CardName>
        </CardSubject>
      </Card>
    </Frame>
  )
}

export function NarrowCard({
  narrow,
}: {
  narrow: NonNullable<CardFactProps["narrow"]>
}): React.ReactElement {
  return (
    <Frame className="max-w-52">
      <Card>
        <CardFacts>
          <CardFact label="Team">Finance</CardFact>
          <CardFact label="Workspace" narrow={narrow}>
            <span data-abbreviation="long">Billing workspace</span>
            <span data-abbreviation="short" className="hidden">
              Billing
            </span>
          </CardFact>
        </CardFacts>
      </Card>
    </Frame>
  )
}

export function MoreCard({
  open,
  more = "Covers 40 seats until June.",
}: {
  open: boolean
  more?: string
}): React.ReactElement {
  return (
    <div ref={open ? openMore : undefined} className="w-64 min-w-0 max-w-full">
      <Card>
        <CardSubject>
          <CardName>Annual license</CardName>
          <CardDescription more={more}>Bluegum Health</CardDescription>
        </CardSubject>
      </Card>
    </div>
  )
}

function openMore(node: HTMLDivElement | null): void {
  node?.querySelector<HTMLButtonElement>('button[aria-expanded="false"]')?.click()
}
