import { InlineItemMedia } from "@/components/inline-item.tsx"
import { cn } from "@/lib/cn.ts"

const dotFill = {
  none: "border-dashed text-muted-foreground",
  half: "bg-[linear-gradient(90deg,currentColor_50%,transparent_50%)]",
  full: "bg-current",
} as const

export type DotFill = keyof typeof dotFill

export function StatusDot({ fill }: { fill: DotFill }): React.ReactElement {
  return (
    <InlineItemMedia className="size-2.5 text-current">
      <span
        className={cn(
          "size-2.5 rounded-full border-(length:--status-media-ring) border-current",
          dotFill[fill]
        )}
      />
    </InlineItemMedia>
  )
}
