import type * as React from "react"
import { Button } from "@/components/button.tsx"

export function ButtonPair(): React.ReactElement {
  return (
    <div className="flex items-center gap-related">
      <Button variant="outline">Cancel</Button>
      <Button>Send reminder</Button>
    </div>
  )
}
