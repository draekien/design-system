import { ArrowRight02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { Button } from "@/components/button.tsx"

export function ButtonHero(): React.ReactElement {
  return (
    <Button variant="hero">
      Create a workspace
      <HugeiconsIcon icon={ArrowRight02Icon} data-icon="inline-end" className="rtl:-scale-x-100" />
    </Button>
  )
}
