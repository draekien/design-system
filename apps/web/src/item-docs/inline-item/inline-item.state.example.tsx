import type * as React from "react"
import {
  InlineItem,
  InlineItemAddon,
  InlineItemLabel,
  InlineItemMedia,
} from "@/components/inline-item.tsx"
import { cn } from "@/lib/cn.ts"

const dotFill = {
  none: "border-dashed text-muted-foreground",
  half: "bg-[linear-gradient(90deg,currentColor_50%,transparent_50%)]",
  full: "bg-current",
} as const

function StateDot({ fill }: { fill: keyof typeof dotFill }): React.ReactElement {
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

export function InlineItemState(): React.ReactElement {
  return (
    <div className="flex w-48 flex-col gap-related text-sm">
      <InlineItem>
        <StateDot fill="none" />
        <InlineItemLabel>Draft</InlineItemLabel>
      </InlineItem>
      <InlineItem>
        <StateDot fill="half" />
        <InlineItemLabel>In review</InlineItemLabel>
        <InlineItemAddon>since 3 Oct</InlineItemAddon>
      </InlineItem>
      <InlineItem>
        <StateDot fill="full" />
        <InlineItemLabel>Approved</InlineItemLabel>
        <InlineItemAddon>on 3 Oct</InlineItemAddon>
      </InlineItem>
    </div>
  )
}
