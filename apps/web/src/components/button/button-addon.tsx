import { Comment01Icon, GithubIcon, StarIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { Button, ButtonAddon } from "@/components/button.tsx"
import { Figure } from "@/components/figure.tsx"

export function ButtonAddonExample(): React.ReactElement {
  return (
    <div className="flex flex-wrap items-center gap-related">
      <Button variant="outline">
        <HugeiconsIcon icon={GithubIcon} data-icon="inline-start" />
        Star repository
        <ButtonAddon>
          <HugeiconsIcon icon={StarIcon} />
          <Figure value={128400} />
          <span className="sr-only">stars</span>
        </ButtonAddon>
      </Button>
      <Button variant="outline" size="sm">
        Star
        <ButtonAddon>
          <HugeiconsIcon icon={StarIcon} />
          <Figure value={9999} />
          <span className="sr-only">stars</span>
        </ButtonAddon>
      </Button>
      <Button variant="ghost">
        <ButtonAddon align="inline-start">
          <HugeiconsIcon icon={Comment01Icon} />
          <Figure value={12} />
        </ButtonAddon>
        Show comments
      </Button>
    </div>
  )
}
