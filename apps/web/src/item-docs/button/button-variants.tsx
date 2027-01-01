import { Link01Icon, MoreHorizontalIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import type * as React from "react"
import { Button, ButtonMedia, type ButtonProps } from "@/components/button.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"

type States = Pick<ButtonProps, "loading" | "disabled">

export function ButtonVariants({ loading, disabled }: States): React.ReactElement {
  return (
    <ul
      aria-label="Button variants"
      className="grid w-full max-w-3xl grid-cols-[repeat(auto-fit,minmax(8rem,1fr))] gap-x-related gap-y-section text-body"
    >
      <Variant name="filled primary">
        <Button loading={loading} disabled={disabled}>
          Send invoice
        </Button>
      </Variant>
      <Variant name="filled secondary">
        <Button loading={loading} disabled={disabled} color="secondary">
          Save draft
        </Button>
      </Variant>
      <Variant name="filled destructive">
        <Button loading={loading} disabled={disabled} color="destructive">
          Void
        </Button>
      </Variant>
      <Variant name="hero">
        <Button loading={loading} disabled={disabled} variant="hero" size="lg">
          Get started
        </Button>
      </Variant>
      <Variant name="outline">
        <Button loading={loading} disabled={disabled} variant="outline">
          Preview
        </Button>
      </Variant>
      <Variant name="ghost">
        <Button loading={loading} disabled={disabled} variant="ghost">
          Duplicate
        </Button>
      </Variant>
      <Variant name="ghost destructive">
        <Button loading={loading} disabled={disabled} variant="ghost" color="destructive">
          Remove
        </Button>
      </Variant>
      <Variant name="inline">
        <Button loading={loading} disabled={disabled} variant="inline">
          Undo
        </Button>
      </Variant>
      <Variant name="icon only">
        <IconButton
          loading={loading}
          disabled={disabled}
          size="md"
          label="Show actions"
          icon={MoreHorizontalIcon}
        />
      </Variant>
      <Variant name="icon only sm">
        <IconButton
          loading={loading}
          disabled={disabled}
          size="sm"
          label="Copy link"
          icon={Link01Icon}
        />
      </Variant>
    </ul>
  )
}

function IconButton({
  size,
  loading,
  disabled,
  label,
  icon,
}: States & {
  size: "sm" | "md"
  label: string
  icon: IconSvgElement
}): React.ReactElement {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            loading={loading}
            disabled={disabled}
            variant="ghost"
            size={size}
            aria-label={label}
          />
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

function Variant({
  name,
  children,
}: {
  name: string
  children: React.ReactNode
}): React.ReactElement {
  return (
    <li className="flex flex-col items-center gap-related">
      <span className="flex h-11 items-center">{children}</span>
      <span className="text-label text-muted-foreground">{name}</span>
    </li>
  )
}
