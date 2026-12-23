import type * as React from "react"
import { ButtonLink as Link } from "@/components/button.tsx"

export function ButtonLink(): React.ReactElement {
  return (
    <div className="flex flex-col items-start gap-section">
      <Link variant="hero" href="#workspaces">
        Create a workspace
      </Link>
      <Link variant="outline" href="#invoices">
        View all invoices
      </Link>
    </div>
  )
}
