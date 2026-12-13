import { GithubIcon, StarIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { Button, ButtonCount } from "@/components/button.tsx"

export function ButtonCountExample(): React.ReactElement {
  return (
    <div className="flex flex-wrap items-center gap-related">
      <Button variant="outline">
        <HugeiconsIcon icon={GithubIcon} data-icon="inline-start" />
        Star on GitHub
        <ButtonCount icon={<HugeiconsIcon icon={StarIcon} />} value={128400} unit="stars" />
      </Button>
      <Button variant="outline" size="sm">
        Star
        <ButtonCount icon={<HugeiconsIcon icon={StarIcon} />} value={9999} unit="stars" />
      </Button>
    </div>
  )
}
