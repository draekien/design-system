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
import { Bullet, BulletLabel, BulletMedia, type BulletProps } from "@/components/bullet.tsx"
import { CardName, CardSubject } from "@/components/card.tsx"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"

export function Fact({
  icon,
  label,
  size,
  className,
  render,
}: {
  icon?: IconSvgElement
  label: string
  size?: BulletProps["size"]
  className?: string
  render?: BulletProps["render"]
}): React.ReactElement {
  return (
    <Bullet size={size} className={className} render={render}>
      {icon === undefined ? null : (
        <BulletMedia>
          <HugeiconsIcon icon={icon} />
        </BulletMedia>
      )}
      <BulletLabel>{label}</BulletLabel>
    </Bullet>
  )
}

export function Due({ size, className }: Pick<BulletProps, "size" | "className">) {
  return <Fact icon={Calendar03Icon} label="15 Nov 2026" size={size} className={className} />
}

export function Priority({ className }: { className?: string }): React.ReactElement {
  return <Fact icon={Flag03Icon} label="High" size="lg" className={className} />
}

export function RestrictedLink({ size }: Pick<BulletProps, "size">): React.ReactElement {
  return (
    <Bullet size={size} render={<a href="#legal" />}>
      <BulletMedia>
        <HugeiconsIcon icon={Folder01Icon} />
      </BulletMedia>
      <BulletLabel>Legal</BulletLabel>
      <BulletMedia label=", restricted">
        <HugeiconsIcon icon={SquareLock02Icon} />
      </BulletMedia>
    </Bullet>
  )
}

export function NewTabLink(): React.ReactElement {
  return (
    <Bullet size="lg" render={<a href="#retention-policy" target="_blank" rel="noreferrer" />}>
      <BulletLabel>Retention policy</BulletLabel>
      <BulletMedia label=", opens in a new tab">
        <HugeiconsIcon icon={ArrowUpRight01Icon} />
      </BulletMedia>
    </Bullet>
  )
}

export function CardOnHover(): React.ReactElement {
  return (
    <PreviewCard>
      <Bullet size="lg" render={<PreviewCardTrigger render={<a href="#workspace-legal" />} />}>
        <BulletMedia>
          <HugeiconsIcon icon={Folder01Icon} />
        </BulletMedia>
        <BulletLabel>Legal</BulletLabel>
      </Bullet>
      <PreviewCardContent>
        <CardSubject>
          <CardName>Legal workspace</CardName>
        </CardSubject>
      </PreviewCardContent>
    </PreviewCard>
  )
}

export function Reviewers({ size }: Pick<BulletProps, "size">): React.ReactElement {
  return (
    <Bullet size={size}>
      <AvatarGroup>
        <Avatar>PS</Avatar>
        <Avatar>MO</Avatar>
        <Avatar>JL</Avatar>
      </AvatarGroup>
      <BulletLabel>3 reviewers</BulletLabel>
    </Bullet>
  )
}

export function Facts({ children }: { children: React.ReactNode }): React.ReactElement {
  return <div className="flex min-w-0 max-w-full flex-col items-start gap-1">{children}</div>
}
