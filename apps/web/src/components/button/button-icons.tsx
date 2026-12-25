import {
  ArrowRight02Icon,
  Copy01Icon,
  Delete02Icon,
  Download04Icon,
  PencilEdit02Icon,
  ViewIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import type * as React from "react"
import { Button, type ButtonProps } from "@/components/button.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"

type States = Pick<ButtonProps, "loading" | "disabled">

type SizedLook =
  | { variant?: "filled"; color?: "primary" | "secondary" | "destructive" }
  | { variant: "outline"; color?: "neutral" }
  | { variant: "ghost"; color?: "neutral" | "destructive" }

type Action = Readonly<{
  look: SizedLook
  label: string
  icon: IconSvgElement
}>

const groups: ReadonlyArray<Readonly<{ title: string; actions: ReadonlyArray<Action> }>> = [
  {
    title: "Filled",
    actions: [
      { look: {}, label: "Export", icon: Download04Icon },
      { look: { color: "secondary" }, label: "Copy", icon: Copy01Icon },
      { look: { color: "destructive" }, label: "Delete", icon: Delete02Icon },
    ],
  },
  {
    title: "Outline",
    actions: [{ look: { variant: "outline" }, label: "Preview", icon: ViewIcon }],
  },
  {
    title: "Ghost",
    actions: [
      { look: { variant: "ghost" }, label: "Edit", icon: PencilEdit02Icon },
      { look: { variant: "ghost", color: "destructive" }, label: "Remove", icon: Delete02Icon },
    ],
  },
]

export function ButtonIcons({ loading, disabled }: States): React.ReactElement {
  return (
    <div className="flex w-full max-w-4xl flex-col items-center gap-section">
      {groups.map(({ title, actions }) => (
        <Group key={title} title={title}>
          {actions.map(({ look, label, icon }) => (
            <Row key={label}>
              <Button loading={loading} disabled={disabled} {...look}>
                <HugeiconsIcon icon={icon} data-icon="inline-start" />
                {label}
              </Button>
              <Button loading={loading} disabled={disabled} {...look}>
                {label}
                <HugeiconsIcon icon={ArrowRight02Icon} data-icon="inline-end" />
              </Button>
              <IconOnly
                loading={loading}
                disabled={disabled}
                look={look}
                size="icon"
                label={label}
                icon={icon}
              />
              <Button loading={loading} disabled={disabled} {...look} size="sm">
                <HugeiconsIcon icon={icon} data-icon="inline-start" />
                {label}
              </Button>
              <Button loading={loading} disabled={disabled} {...look} size="sm">
                {label}
                <HugeiconsIcon icon={ArrowRight02Icon} data-icon="inline-end" />
              </Button>
              <IconOnly
                loading={loading}
                disabled={disabled}
                look={look}
                size="icon-sm"
                label={label}
                icon={icon}
              />
            </Row>
          ))}
        </Group>
      ))}
      <Group title="Hero">
        <Row>
          <Button loading={loading} disabled={disabled} variant="hero">
            <HugeiconsIcon icon={Download04Icon} data-icon="inline-start" />
            Export
          </Button>
          <Button loading={loading} disabled={disabled} variant="hero">
            Get started
            <HugeiconsIcon icon={ArrowRight02Icon} data-icon="inline-end" />
          </Button>
        </Row>
      </Group>
      <Group title="Inline">
        <div className="flex flex-wrap items-center justify-center gap-section">
          <Button loading={loading} disabled={disabled} variant="inline">
            <HugeiconsIcon icon={Download04Icon} data-icon="inline-start" />
            Export
          </Button>
          <Button loading={loading} disabled={disabled} variant="inline">
            View all
            <HugeiconsIcon icon={ArrowRight02Icon} data-icon="inline-end" />
          </Button>
        </div>
      </Group>
    </div>
  )
}

function IconOnly({
  loading,
  disabled,
  look,
  size,
  label,
  icon,
}: States &
  Readonly<{
    look: Action["look"]
    size: "icon" | "icon-sm"
    label: string
    icon: IconSvgElement
  }>): React.ReactElement {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button loading={loading} disabled={disabled} {...look} size={size} aria-label={label} />
        }
      >
        <HugeiconsIcon icon={icon} />
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

function Group({
  title,
  children,
}: Readonly<{ title: string; children: React.ReactNode }>): React.ReactElement {
  return (
    <fieldset className="flex w-full min-w-0 flex-col items-center gap-related pointer-coarse:gap-hit-coarse-gap">
      <legend className="mx-auto mb-2 text-label text-muted-foreground">{title}</legend>
      {children}
    </fieldset>
  )
}

function Row({ children }: Readonly<{ children: React.ReactNode }>): React.ReactElement {
  return (
    <div className="grid w-full grid-cols-1 sm:grid-cols-3 items-center justify-items-center gap-related pointer-coarse:gap-hit-coarse-gap">
      {children}
    </div>
  )
}
