import { Download04Icon, MoreVerticalIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import * as React from "react"
import { Button, ButtonMedia } from "@/components/button.tsx"
import { Chip } from "@/components/chip.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"
import { cn } from "@/lib/cn.ts"

export function Row({
  touchTargets = false,
  children,
}: {
  touchTargets?: boolean
  children: React.ReactNode
}): React.ReactElement {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-center gap-related",
        touchTargets && "pointer-coarse:gap-hit-coarse-gap"
      )}
    >
      {children}
    </div>
  )
}

export function Stack({ children }: { children: React.ReactNode }): React.ReactElement {
  return <div className="flex w-full flex-col items-center gap-related">{children}</div>
}

function Panel({ children }: { children: React.ReactNode }): React.ReactElement {
  return (
    <div className="flex w-full max-w-72 flex-col gap-related rounded-lg border bg-card p-3">
      {children}
    </div>
  )
}

export function Dialog({
  title,
  consequence,
  children,
}: {
  title: string
  consequence: string
  children: React.ReactNode
}): React.ReactElement {
  return (
    <Panel>
      <p className="font-semibold">{title}</p>
      <p className="text-muted-foreground">{consequence}</p>
      <div className="flex flex-wrap justify-end gap-related">{children}</div>
    </Panel>
  )
}

export function IconButton({
  label,
  icon,
  size = "md",
  variant = "ghost",
  color,
}: {
  label: string
  icon: IconSvgElement
  size?: "sm" | "md"
  variant?: "ghost" | "outline"
  color?: "destructive"
}): React.ReactElement {
  const look = variant === "ghost" ? { variant, color } : { variant }
  return (
    <Tooltip>
      <TooltipTrigger render={<Button {...look} size={size} aria-label={label} />}>
        <ButtonMedia>
          <HugeiconsIcon icon={icon} />
        </ButtonMedia>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

export function RecordMenu({
  items,
  divided,
}: {
  items: ReadonlyArray<string>
  divided: boolean
}): React.ReactElement {
  return (
    <ul className="flex w-48 flex-col gap-run rounded-lg border bg-background p-1 shadow-popover">
      {items.map((item) => (
        <React.Fragment key={item}>
          {divided && item === "Delete" ? (
            <li aria-hidden="true" className="my-1 border-t" />
          ) : null}
          <li
            className={cn(
              "flex min-h-8 items-center rounded-sm px-2 text-sm",
              item === "Delete" && "text-destructive"
            )}
          >
            {item}
          </li>
        </React.Fragment>
      ))}
    </ul>
  )
}

export function RecordHeader({
  actions,
  more,
}: {
  actions: ReadonlyArray<string>
  more: boolean
}): React.ReactElement {
  return (
    <div className="flex w-full max-w-80 flex-wrap items-center justify-between gap-related rounded-lg border bg-card p-3">
      <p className="font-semibold">Access review</p>
      <div className="flex flex-wrap items-center gap-run pointer-coarse:gap-hit-coarse-gap">
        {actions.map((action) => (
          <Button key={action} variant="ghost" size="sm">
            {action}
          </Button>
        ))}
        {more ? <IconButton size="sm" label="Show actions" icon={MoreVerticalIcon} /> : null}
      </div>
    </div>
  )
}

export function Loading(): React.ReactElement {
  return (
    <Stack>
      <Button loading>Save draft</Button>
      <p role="status" className="text-muted-foreground">
        Saving the draft
      </p>
    </Stack>
  )
}

export function ExportButton({ size }: { size?: "sm" }): React.ReactElement {
  return (
    <Button variant="outline" size={size}>
      Export
    </Button>
  )
}

export function ExportIconButton(): React.ReactElement {
  return <IconButton variant="outline" label="Export" icon={Download04Icon} />
}

export function ChipRow({ variant }: { variant: "ghost" | "outline" }): React.ReactElement {
  return (
    <Row touchTargets>
      <Chip>Finance</Chip>
      <Chip>Overdue</Chip>
      <Button variant={variant} size="sm">
        Add label
      </Button>
    </Row>
  )
}

export function ReminderCard({ stretched }: { stretched: boolean }): React.ReactElement {
  return (
    <Panel>
      <p className="font-semibold">Reminder for 3 invoices</p>
      <p className="text-muted-foreground">Goes to Bluegum Health.</p>
      <Button className={stretched ? "w-full" : "self-start"}>Send</Button>
    </Panel>
  )
}
