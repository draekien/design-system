import { ArrowRight02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import {
  Button,
  ButtonLabel,
  ButtonLink,
  ButtonMedia,
  type ButtonProps,
} from "@/components/button.tsx"

type States = Pick<ButtonProps, "loading" | "disabled">

export function ButtonHero({ loading, disabled }: States): React.ReactElement {
  return (
    <div className="flex flex-col items-center gap-section">
      <Group title="Button">
        <Button loading={loading} disabled={disabled} variant="hero" size="lg">
          <ButtonLabel>Create a workspace</ButtonLabel>
          <ButtonMedia>
            <HugeiconsIcon icon={ArrowRight02Icon} />
          </ButtonMedia>
        </Button>
        <Button loading={loading} disabled={disabled} variant="hero" size="lg">
          Start a trial
        </Button>
      </Group>
      <Group title="Sizes">
        <Button loading={loading} disabled={disabled} variant="hero" size="sm">
          Start a trial
        </Button>
        <Button loading={loading} disabled={disabled} variant="hero" size="md">
          Start a trial
        </Button>
      </Group>
      <Group title="ButtonLink">
        <ButtonLink variant="hero" size="lg" href="#pricing">
          View pricing
        </ButtonLink>
        <ButtonLink variant="hero" size="lg" href="#docs">
          <ButtonLabel>Read the docs</ButtonLabel>
          <ButtonMedia>
            <HugeiconsIcon icon={ArrowRight02Icon} />
          </ButtonMedia>
        </ButtonLink>
      </Group>
    </div>
  )
}

function Group({
  title,
  children,
}: Readonly<{ title: string; children: React.ReactNode }>): React.ReactElement {
  return (
    <fieldset className="flex flex-col items-center gap-related">
      <legend className="mx-auto mb-2 text-label text-muted-foreground">{title}</legend>
      {children}
    </fieldset>
  )
}
