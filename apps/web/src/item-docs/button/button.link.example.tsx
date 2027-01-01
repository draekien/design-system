import { ArrowRight02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { ButtonMedia, ButtonLink as Link } from "@/components/button.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"

type SizedLook =
  | { variant?: "filled"; color?: "primary" | "secondary" | "destructive" }
  | { variant: "outline"; color?: "neutral" }
  | { variant: "ghost"; color?: "neutral" | "destructive" }

type Destination = Readonly<{ look: SizedLook; label: string }>

const groups: ReadonlyArray<Readonly<{ title: string; destinations: ReadonlyArray<Destination> }>> =
  [
    {
      title: "Filled",
      destinations: [
        { look: {}, label: "View invoices" },
        { look: { color: "secondary" }, label: "View drafts" },
        { look: { color: "destructive" }, label: "View voided" },
      ],
    },
    { title: "Outline", destinations: [{ look: { variant: "outline" }, label: "View records" }] },
    {
      title: "Ghost",
      destinations: [
        { look: { variant: "ghost" }, label: "View teams" },
        { look: { variant: "ghost", color: "destructive" }, label: "View deleted" },
      ],
    },
  ]

const arrow = <HugeiconsIcon icon={ArrowRight02Icon} />

export function ButtonLink(): React.ReactElement {
  return (
    <div className="flex w-full max-w-4xl flex-col items-center gap-section">
      {groups.map(({ title, destinations }) => (
        <Group key={title} title={title}>
          {destinations.map(({ look, label }) => (
            <Row key={label}>
              <Link {...look} href="#records">
                {label}
              </Link>
              <Link {...look} size="sm" href="#records">
                {label}
              </Link>
              <IconOnly look={look} size="md" label={label} />
              <IconOnly look={look} size="sm" label={label} />
            </Row>
          ))}
        </Group>
      ))}
      <Group title="Hero">
        <Link variant="hero" size="lg" href="#workspaces">
          Create a workspace
        </Link>
      </Group>
      <Group title="Inline">
        <Link variant="inline" href="#records">
          View all records
        </Link>
      </Group>
    </div>
  )
}

function IconOnly({
  look,
  size,
  label,
}: Readonly<{
  look: Destination["look"]
  size: "sm" | "md"
  label: string
}>): React.ReactElement {
  return (
    <Tooltip>
      <TooltipTrigger render={<Link {...look} size={size} aria-label={label} href="#records" />}>
        <ButtonMedia>{arrow}</ButtonMedia>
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
    <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(7rem,1fr))] items-center justify-items-center gap-related pointer-coarse:gap-hit-coarse-gap">
      {children}
    </div>
  )
}
