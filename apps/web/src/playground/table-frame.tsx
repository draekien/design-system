import type * as React from "react"
import { cn } from "@/lib/cn.ts"

export function TableFrame({
  cards,
  children,
}: {
  cards: boolean
  children: React.ReactNode
}): React.ReactElement {
  return (
    <div className="@container">
      <div
        className={cn(
          "overflow-hidden rounded-lg border bg-card text-card-foreground [--table-surface:var(--card)] [--tabs-surface:var(--card)]",
          cards &&
            "@max-stack:overflow-visible @max-stack:border-0 @max-stack:bg-transparent @max-stack:[--tabs-surface:var(--background)]"
        )}
      >
        {children}
      </div>
    </div>
  )
}
