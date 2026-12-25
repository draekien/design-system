import { ArrowRight02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { Button, ButtonLink, type ButtonProps } from "@/components/button.tsx"

type States = Pick<ButtonProps, "loading" | "disabled">

export function ButtonHero({ loading, disabled }: States): React.ReactElement {
  return (
    <div className="flex flex-col items-center gap-section">
      <Group title="Button">
        <Button loading={loading} disabled={disabled} variant="hero">
          Create a workspace
          <HugeiconsIcon icon={ArrowRight02Icon} data-icon="inline-end" />
        </Button>
        <Button loading={loading} disabled={disabled} variant="hero">
          Start a trial
        </Button>
      </Group>
      <Group title="ButtonLink">
        <ButtonLink variant="hero" href="#pricing">
          View pricing
        </ButtonLink>
        <ButtonLink variant="hero" href="#docs">
          Read the docs
          <HugeiconsIcon icon={ArrowRight02Icon} data-icon="inline-end" />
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
