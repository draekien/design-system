import type * as React from "react"
import { Button, type ButtonConfirmation } from "@/components/button.tsx"
import { cn } from "@/lib/cn.ts"

export function Looks({
  className,
  destructiveClassName,
  ...props
}: {
  className?: string
  destructiveClassName?: string
  disabled?: boolean
  loading?: boolean
  confirmation?: ButtonConfirmation
  ref?: React.Ref<HTMLButtonElement>
  "data-pressing"?: ""
  style?: React.CSSProperties
}): React.ReactElement {
  const { confirmation } = props
  const voiding = {
    ...props,
    confirmation: confirmation && { ...confirmation, verb: "void", question: "Void this record?" },
  }
  return (
    <span className="flex flex-col items-center gap-3 pb-section">
      <Button color="secondary" className={className} {...props}>
        {confirmation ? "Close March" : "Archive"}
      </Button>
      <Button color="destructive" className={cn(className, destructiveClassName)} {...voiding}>
        Void
      </Button>
      <Button variant="ghost" color="destructive" className={className} {...voiding}>
        Void
      </Button>
    </span>
  )
}
