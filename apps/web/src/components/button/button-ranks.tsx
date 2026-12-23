import type * as React from "react"
import { Button } from "@/components/button.tsx"

export function ButtonRanks(): React.ReactElement {
  return (
    <div className="flex flex-col items-start gap-section">
      <div className="flex items-center gap-related">
        <Button variant="secondary">Save draft</Button>
        <Button>Review invoice</Button>
      </div>
      <div className="flex items-center gap-related">
        <Button variant="ghost">Export</Button>
        <Button variant="ghost">Clear</Button>
      </div>
      <div className="flex items-center gap-related">
        <Button variant="outline">Cancel</Button>
        <Button variant="destructive">Void 2 invoices</Button>
      </div>
      <p className="text-body text-muted-foreground">
        Lines could not load: the billing service did not respond.{" "}
        <Button variant="inline" className="text-foreground">
          Retry lines
        </Button>
      </p>
    </div>
  )
}
