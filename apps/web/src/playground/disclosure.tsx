import { Collapsible } from "@base-ui/react/collapsible"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { Button } from "@/components/button.tsx"

export function Disclosure({
  label,
  count,
  children,
}: {
  label: string
  count?: number
  children: React.ReactNode
}): React.ReactElement {
  return (
    <Collapsible.Root className="flex flex-col items-start gap-related">
      <Collapsible.Trigger render={<Button variant="ghost" className="-ms-2.5" />}>
        <HugeiconsIcon
          icon={ArrowRight01Icon}
          strokeWidth={1.75}
          aria-hidden="true"
          data-icon="inline-start"
          className="text-muted-foreground group-data-panel-open/button:rotate-90 motion-safe:transition-transform"
        />
        {label}
        {count === undefined ? null : (
          <>
            {" "}
            <span className="font-normal text-muted-foreground tabular-nums">{count}</span>
          </>
        )}
      </Collapsible.Trigger>
      <Collapsible.Panel hiddenUntilFound className="w-full">
        {children}
      </Collapsible.Panel>
    </Collapsible.Root>
  )
}
