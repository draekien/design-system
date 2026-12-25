import type * as React from "react"
import { Button, type ButtonConfirmation } from "@/components/button.tsx"
import { cn } from "@/lib/cn.ts"

export function Looks({
  className,
  destructiveClassName,
  ghostProps,
  ...props
}: {
  className?: string
  destructiveClassName?: string
  ghostProps?: { "data-popup-open": "" }
  disabled?: boolean
  loading?: boolean
  confirmation?: ButtonConfirmation
  ref?: React.Ref<HTMLButtonElement>
  "data-pressed"?: ""
  style?: React.CSSProperties
}): React.ReactElement {
  return (
    <span className="flex flex-wrap items-center justify-center gap-related">
      <Button color="secondary" className={className} {...props}>
        Archive
      </Button>
      <Button color="destructive" className={cn(className, destructiveClassName)} {...props}>
        Archive
      </Button>
      <Button variant="ghost" color="destructive" className={className} {...ghostProps} {...props}>
        Archive
      </Button>
    </span>
  )
}
