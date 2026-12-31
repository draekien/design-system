import type * as React from "react"

export function Note({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <p id={id} className="text-muted-foreground text-xs">
      {children}
    </p>
  )
}
