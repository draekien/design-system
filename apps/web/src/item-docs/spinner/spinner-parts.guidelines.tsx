import type * as React from "react"
import { Spinner } from "@/components/spinner.tsx"
import { Switch } from "@/components/switch.tsx"
import { cn } from "@/lib/cn.ts"

export function Working({
  children,
  className,
  spinner,
  status = false,
}: {
  children: React.ReactNode
  className?: string
  spinner?: string
  status?: boolean
}): React.ReactElement {
  return (
    <p
      role={status ? "status" : undefined}
      className={cn("flex items-center justify-center gap-related", className)}
    >
      <Spinner className={spinner} />
      {children}
    </p>
  )
}

export function Reminders({ doubled }: { doubled: boolean }): React.ReactElement {
  return (
    <span className="flex items-center gap-related">
      Email reminders
      {doubled ? <Spinner /> : null}
      <Switch aria-label="Email reminders" defaultChecked pending />
    </span>
  )
}

export function Saving(): React.ReactElement {
  return (
    <Working className="text-muted-foreground" status>
      Saving invoice INV-2041
    </Working>
  )
}
