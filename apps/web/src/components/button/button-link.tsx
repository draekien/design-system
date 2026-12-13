import type * as React from "react"
import { buttonClass } from "@/components/button.tsx"

export function ButtonLink(): React.ReactElement {
  return (
    <a
      href="#invoices"
      data-slot="button"
      data-variant="outline"
      className={buttonClass({ variant: "outline" })}
    >
      View all invoices
    </a>
  )
}
