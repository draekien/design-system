import { Toggle } from "@base-ui/react/toggle"
import { Shield01Icon, ViewIcon, ViewOffSlashIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import * as React from "react"
import { Avatar } from "@/components/avatar.tsx"
import {
  Chip,
  ChipAction,
  ChipMedia,
  ChipMore,
  ChipName,
  ChipSegment,
  type ChipSegmentProps,
} from "@/components/chip.tsx"
import { cn } from "@/lib/cn.ts"

export function ValueChip({
  shape,
  name = "Security",
}: {
  shape?: "pill" | "badge"
  name?: string
}): React.ReactElement {
  return (
    <Chip shape={shape}>
      <ChipName>{name}</ChipName>
    </Chip>
  )
}

export function IconChip(): React.ReactElement {
  return (
    <Chip>
      <ChipMedia>
        <HugeiconsIcon icon={Shield01Icon} />
      </ChipMedia>
      <ChipName>Security</ChipName>
    </Chip>
  )
}

export function PersonChip(): React.ReactElement {
  return (
    <Chip>
      <ChipMedia>
        <Avatar>P</Avatar>
      </ChipMedia>
      <ChipName>Priya Shah</ChipName>
    </Chip>
  )
}

export function RemovableChip({
  actionClassName,
  disabled,
}: {
  actionClassName?: string
  disabled?: boolean
}): React.ReactElement {
  return (
    <Chip>
      <ChipName>Security</ChipName>
      <ChipAction label="Remove Security" className={actionClassName} disabled={disabled} />
    </Chip>
  )
}

export function MoreChip(): React.ReactElement {
  return <ChipMore values={["Audit", "Compliance"]} noun={{ one: "label", other: "labels" }} />
}

export function ToggleChip({
  pressed = false,
  disabled,
  className,
  name = "Owner",
}: {
  pressed?: boolean
  disabled?: boolean
  className?: string
  name?: string
}): React.ReactElement {
  const [on, setOn] = React.useState(pressed)
  return (
    <Chip
      shape="badge"
      className={className}
      render={<Toggle pressed={on} onPressedChange={setOn} disabled={disabled} />}
    >
      <ChipMedia>
        <HugeiconsIcon icon={on ? ViewIcon : ViewOffSlashIcon} strokeWidth={1.75} />
      </ChipMedia>
      <ChipName>{name}</ChipName>
    </Chip>
  )
}

export function OperatorSymbol(): React.ReactElement {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <path d="M3 2.5V6a3 3 0 0 0 6 0V2.5" />
    </svg>
  )
}

export function FilterChip({
  value = "2 labels",
  operatorProps,
  valueClassName,
}: {
  value?: string
  operatorProps?: ChipSegmentProps & { "data-popup-open"?: string }
  valueClassName?: string
}): React.ReactElement {
  return (
    <Chip shape="badge" role="group" aria-label="Label filter">
      <ChipName>Label</ChipName>
      <ChipSegment label="includes any of" {...operatorProps}>
        <OperatorSymbol />
      </ChipSegment>
      <ChipSegment className={cn(valueClassName)}>
        <ChipName>{value}</ChipName>
      </ChipSegment>
      <ChipAction label="Clear filter" />
    </Chip>
  )
}
