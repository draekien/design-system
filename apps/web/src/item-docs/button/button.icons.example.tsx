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
import { Button, ButtonLabel, ButtonMedia, type ButtonProps } from "@/components/button.tsx"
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
                <ButtonMedia>
                  <HugeiconsIcon icon={icon} />
                </ButtonMedia>
                <ButtonLabel>{label}</ButtonLabel>
              </Button>
              <Button loading={loading} disabled={disabled} {...look}>
                <ButtonLabel>{label}</ButtonLabel>
                <ButtonMedia>
                  <HugeiconsIcon icon={ArrowRight02Icon} />
                </ButtonMedia>
              </Button>
              <IconOnly
                loading={loading}
                disabled={disabled}
                look={look}
                size="md"
                label={label}
                icon={icon}
              />
              <Button loading={loading} disabled={disabled} {...look} size="sm">
                <ButtonMedia>
                  <HugeiconsIcon icon={icon} />
                </ButtonMedia>
                <ButtonLabel>{label}</ButtonLabel>
              </Button>
              <Button loading={loading} disabled={disabled} {...look} size="sm">
                <ButtonLabel>{label}</ButtonLabel>
                <ButtonMedia>
                  <HugeiconsIcon icon={ArrowRight02Icon} />
                </ButtonMedia>
              </Button>
              <IconOnly
                loading={loading}
                disabled={disabled}
                look={look}
                size="sm"
                label={label}
                icon={icon}
              />
            </Row>
          ))}
        </Group>
      ))}
      <Group title="Hero">
        <Row>
          <Button loading={loading} disabled={disabled} variant="hero" size="lg">
            <ButtonMedia>
              <HugeiconsIcon icon={Download04Icon} />
            </ButtonMedia>
            <ButtonLabel>Export</ButtonLabel>
          </Button>
          <Button loading={loading} disabled={disabled} variant="hero" size="lg">
            <ButtonLabel>Get started</ButtonLabel>
            <ButtonMedia>
              <HugeiconsIcon icon={ArrowRight02Icon} />
            </ButtonMedia>
          </Button>
          <IconOnly
            loading={loading}
            disabled={disabled}
            look={{ variant: "hero" }}
            size="lg"
            label="Export"
            icon={Download04Icon}
          />
        </Row>
      </Group>
      <Group title="Inline">
        <div className="flex flex-wrap items-center justify-center gap-section">
          <Button loading={loading} disabled={disabled} variant="inline">
            <ButtonMedia>
              <HugeiconsIcon icon={Download04Icon} />
            </ButtonMedia>
            <ButtonLabel>Export</ButtonLabel>
          </Button>
          <Button loading={loading} disabled={disabled} variant="inline">
            <ButtonLabel>View all</ButtonLabel>
            <ButtonMedia>
              <HugeiconsIcon icon={ArrowRight02Icon} />
            </ButtonMedia>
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
    look: Action["look"] | { variant: "hero" }
    size: "sm" | "md" | "lg"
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
        <ButtonMedia>
          <HugeiconsIcon icon={icon} />
        </ButtonMedia>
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
    <div className="flex w-full flex-wrap items-center justify-center gap-related pointer-coarse:gap-hit-coarse-gap">
      {children}
    </div>
  )
}
