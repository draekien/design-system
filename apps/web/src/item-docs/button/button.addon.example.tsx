import { Comment01Icon, StarIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import type * as React from "react"
import { Button, ButtonAddon, type ButtonProps } from "@/components/button.tsx"
import { Figure } from "@/components/figure.tsx"

type States = Pick<ButtonProps, "loading" | "disabled">

type SizedLook =
  | { variant?: "filled"; color?: "primary" | "secondary" | "destructive" }
  | { variant: "outline"; color?: "neutral" }
  | { variant: "ghost"; color?: "neutral" | "destructive" }

type Action = Readonly<{ look: SizedLook; label: string }>

const groups: ReadonlyArray<Readonly<{ title: string; actions: ReadonlyArray<Action> }>> = [
  {
    title: "Filled",
    actions: [
      { look: {}, label: "Star" },
      { look: { color: "secondary" }, label: "Watch" },
      { look: { color: "destructive" }, label: "Unstar" },
    ],
  },
  { title: "Outline", actions: [{ look: { variant: "outline" }, label: "Follow" }] },
  {
    title: "Ghost",
    actions: [
      { look: { variant: "ghost" }, label: "Like" },
      { look: { variant: "ghost", color: "destructive" }, label: "Unfollow" },
    ],
  },
]

export function ButtonAddonExample({ loading, disabled }: States): React.ReactElement {
  return (
    <div className="flex w-full max-w-4xl flex-col items-center gap-section">
      {groups.map(({ title, actions }) => (
        <Group key={title} title={title}>
          {actions.map(({ look, label }) => (
            <Row key={label}>
              <Button loading={loading} disabled={disabled} {...look}>
                {label}
                <Count icon={StarIcon} value={128_400} unit="stars" />
              </Button>
              <Button loading={loading} disabled={disabled} {...look}>
                <Count align="inline-start" icon={Comment01Icon} value={12} unit="comments" />
                {label}
              </Button>
              <Button loading={loading} disabled={disabled} {...look} size="sm">
                {label}
                <Count icon={StarIcon} value={9999} unit="stars" />
              </Button>
            </Row>
          ))}
        </Group>
      ))}
      <Group title="Hero">
        <Row>
          <Button loading={loading} disabled={disabled} variant="hero" size="lg">
            Star repository
            <Count icon={StarIcon} value={128_400} unit="stars" />
          </Button>
        </Row>
      </Group>
      <Group title="Inline">
        <Row>
          <Button loading={loading} disabled={disabled} variant="inline">
            Show comments
            <Count icon={Comment01Icon} value={12} unit="comments" />
          </Button>
        </Row>
      </Group>
    </div>
  )
}

function Count({
  icon,
  value,
  unit,
  ...props
}: Readonly<{
  align?: "inline-start" | "inline-end"
  icon: IconSvgElement
  value: number
  unit: string
}>): React.ReactElement {
  return (
    <ButtonAddon {...props}>
      <HugeiconsIcon icon={icon} />
      <Figure value={value} />
      <span className="sr-only">{unit}</span>
    </ButtonAddon>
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
