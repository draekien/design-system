import { Collapsible } from "@base-ui/react/collapsible"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { cn } from "@/lib/cn.ts"
import { focusRing } from "./playground-styles.ts"

export function Disclosure({
  label,
  count,
  children,
}: {
  label: string
  count: number
  children: React.ReactNode
}): React.ReactElement {
  return (
    <Collapsible.Root className="flex flex-col items-start gap-related">
      <Collapsible.Trigger
        className={cn(
          "group -ml-1 inline-flex min-h-7 cursor-pointer items-center gap-related rounded-sm px-1 font-medium text-sm hover:bg-foreground/7 pointer-coarse:min-h-11",
          focusRing
        )}
      >
        <HugeiconsIcon
          icon={ArrowRight01Icon}
          size={16}
          strokeWidth={1.75}
          aria-hidden="true"
          className="text-muted-foreground group-data-panel-open:rotate-90 motion-safe:transition-transform"
        />
        {label} <span className="font-normal text-muted-foreground tabular-nums">{count}</span>
      </Collapsible.Trigger>
      <Collapsible.Panel hiddenUntilFound className="w-full">
        {children}
      </Collapsible.Panel>
    </Collapsible.Root>
  )
}
