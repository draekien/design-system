import {
  ArrowUpRight01Icon,
  Calendar03Icon,
  Flag03Icon,
  Folder01Icon,
  SquareLock02Icon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import type * as React from "react"
import { Avatar, AvatarGroup } from "@/components/avatar.tsx"
import { CardName, CardSubject } from "@/components/card.tsx"
import {
  InlineItem,
  InlineItemAddon,
  InlineItemLabel,
  InlineItemMedia,
  type InlineItemProps,
} from "@/components/inline-item.tsx"
import {
  List,
  ListRow,
  ListRowLink,
  ListRowMedia,
  ListRowName,
  ListRowSubject,
} from "@/components/list.tsx"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"
import { type DotFill, StatusDot } from "../../lockups/shared/status-dot.tsx"

export function Fact({
  icon,
  label,
  size = "sm",
  className,
  render,
}: {
  icon?: IconSvgElement
  label: string
  size?: InlineItemProps["size"]
  className?: string
  render?: InlineItemProps["render"]
}): React.ReactElement {
  return (
    <InlineItem size={size} className={className} render={render}>
      {icon === undefined ? null : (
        <InlineItemMedia>
          <HugeiconsIcon icon={icon} />
        </InlineItemMedia>
      )}
      <InlineItemLabel>{label}</InlineItemLabel>
    </InlineItem>
  )
}

export function Due({ size, className }: Pick<InlineItemProps, "size" | "className">) {
  return <Fact icon={Calendar03Icon} label="15 Nov 2026" size={size} className={className} />
}

export function Priority({ className }: { className?: string }): React.ReactElement {
  return <Fact icon={Flag03Icon} label="High" size="md" className={className} />
}

export function RestrictedLink({ size = "sm" }: Pick<InlineItemProps, "size">): React.ReactElement {
  return (
    <InlineItem size={size} render={<a href="#legal" />}>
      <InlineItemMedia>
        <HugeiconsIcon icon={Folder01Icon} />
      </InlineItemMedia>
      <InlineItemLabel>Legal</InlineItemLabel>
      <InlineItemMedia label=", restricted">
        <HugeiconsIcon icon={SquareLock02Icon} />
      </InlineItemMedia>
    </InlineItem>
  )
}

export function NewTabLink(): React.ReactElement {
  return (
    <InlineItem size="md" render={<a href="#retention-policy" target="_blank" rel="noreferrer" />}>
      <InlineItemLabel>Retention policy</InlineItemLabel>
      <InlineItemMedia label=", opens in a new tab">
        <HugeiconsIcon icon={ArrowUpRight01Icon} />
      </InlineItemMedia>
    </InlineItem>
  )
}

export function CardOnHover(): React.ReactElement {
  return (
    <PreviewCard>
      <InlineItem size="md" render={<PreviewCardTrigger render={<a href="#workspace-legal" />} />}>
        <InlineItemMedia>
          <HugeiconsIcon icon={Folder01Icon} />
        </InlineItemMedia>
        <InlineItemLabel>Legal</InlineItemLabel>
      </InlineItem>
      <PreviewCardContent>
        <CardSubject>
          <CardName>Legal workspace</CardName>
        </CardSubject>
      </PreviewCardContent>
    </PreviewCard>
  )
}

export function Reviewers({ size = "sm" }: Pick<InlineItemProps, "size">): React.ReactElement {
  return (
    <InlineItem size={size}>
      <AvatarGroup>
        <Avatar>PS</Avatar>
        <Avatar>MO</Avatar>
        <Avatar>JL</Avatar>
      </AvatarGroup>
      <InlineItemLabel>3 reviewers</InlineItemLabel>
    </InlineItem>
  )
}

export function Facts({ children }: { children: React.ReactNode }): React.ReactElement {
  return <div className="flex min-w-0 max-w-full flex-col items-start gap-related">{children}</div>
}

export function State({
  fill,
  name,
  addon,
  className,
}: {
  fill: DotFill
  name: string
  addon?: string
  className?: string
}): React.ReactElement {
  return (
    <InlineItem className={className}>
      <StatusDot fill={fill} />
      <InlineItemLabel>{name}</InlineItemLabel>
      {addon === undefined ? null : <InlineItemAddon>{addon}</InlineItemAddon>}
    </InlineItem>
  )
}

export function DotRow({
  fill,
  state,
  record,
  card = false,
}: {
  fill: DotFill
  state: string
  record: string
  card?: boolean
}): React.ReactElement {
  const item = <State fill={fill} name={state} />
  return (
    <List aria-label={`Records, ${record}`} className="w-full">
      <ListRow>
        <ListRowLink href={`#${record.replaceAll(" ", "-")}`}>
          <ListRowSubject>
            <ListRowMedia>
              {card ? (
                <PreviewCard>
                  <PreviewCardTrigger>{item}</PreviewCardTrigger>
                  <PreviewCardContent>
                    <CardSubject>
                      <CardName>{state}</CardName>
                    </CardSubject>
                  </PreviewCardContent>
                </PreviewCard>
              ) : (
                item
              )}
            </ListRowMedia>
            <ListRowName>{record}</ListRowName>
          </ListRowSubject>
        </ListRowLink>
      </ListRow>
    </List>
  )
}
