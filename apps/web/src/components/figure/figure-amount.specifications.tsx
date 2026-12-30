import type * as React from "react"
import { Figure } from "@/components/figure.tsx"

export function Amount({ className }: { className?: string }): React.ReactElement {
  return (
    <span className="text-body">
      <Figure
        value={12_840.5}
        format={{ style: "currency", currency: "AUD" }}
        locale="en-AU"
        className={className}
      />
    </span>
  )
}
