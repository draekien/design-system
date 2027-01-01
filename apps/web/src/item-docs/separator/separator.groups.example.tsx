import type * as React from "react"
import { Button } from "@/components/button.tsx"
import { Separator } from "@/components/separator.tsx"

export function SeparatorGroups(): React.ReactElement {
  return (
    <div className="flex w-full max-w-sm flex-col gap-related text-sm">
      <p>Quarterly access review</p>
      <Separator />
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="sm">
          Assign
        </Button>
        <Separator orientation="vertical" />
        <Button variant="ghost" color="destructive" size="sm">
          Archive
        </Button>
      </div>
    </div>
  )
}
