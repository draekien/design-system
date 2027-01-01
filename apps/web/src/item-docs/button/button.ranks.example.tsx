import type * as React from "react"
import { Button, type ButtonProps } from "@/components/button.tsx"

type States = Pick<ButtonProps, "loading" | "disabled">

export function ButtonRanks({ loading, disabled }: States): React.ReactElement {
  return (
    <div className="flex flex-col items-start gap-section">
      <div className="flex items-center gap-related">
        <Button loading={loading} disabled={disabled} color="secondary">
          Save draft
        </Button>
        <Button loading={loading} disabled={disabled}>
          Review invoice
        </Button>
      </div>
      <div className="flex items-center gap-related">
        <Button loading={loading} disabled={disabled} variant="ghost">
          Export
        </Button>
        <Button loading={loading} disabled={disabled} variant="ghost">
          Clear
        </Button>
        <Button loading={loading} disabled={disabled} variant="ghost" color="destructive">
          Delete
        </Button>
      </div>
      <div className="flex items-center gap-related">
        <Button loading={loading} disabled={disabled} variant="outline">
          Cancel
        </Button>
        <Button loading={loading} disabled={disabled} color="destructive">
          Void 2 invoices
        </Button>
      </div>
      <div className="flex items-center gap-related">
        <Button loading={loading} disabled={disabled} variant="outline">
          View pricing
        </Button>
        <Button loading={loading} disabled={disabled} variant="hero" size="lg">
          Start a trial
        </Button>
      </div>
      <p className="text-body text-muted-foreground">
        Lines could not load: the billing service did not respond.{" "}
        <Button loading={loading} disabled={disabled} variant="inline" className="text-foreground">
          Retry lines
        </Button>
      </p>
    </div>
  )
}
