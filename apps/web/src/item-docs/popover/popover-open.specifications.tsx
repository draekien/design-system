import * as React from "react"
import {
  Popover,
  PopoverContent,
  type PopoverContentProps,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/popover.tsx"

const pinned = { side: "none", align: "none", fallbackAxisSide: "none" } as const

export function InPlacePopover(
  props: Omit<
    PopoverContentProps,
    "container" | "collisionAvoidance" | "initialFocus" | "className"
  >
): React.ReactElement {
  const [node, setNode] = React.useState<HTMLDivElement | null>(null)
  return (
    <div ref={setNode}>
      {node === null ? null : (
        <PopoverContent
          container={node}
          collisionAvoidance={pinned}
          initialFocus={false}
          className="max-h-none overflow-visible"
          {...props}
        />
      )}
    </div>
  )
}

export function OpenPopover({
  trigger,
  children,
}: {
  trigger: React.ReactNode
  children: React.ReactNode
}): React.ReactElement {
  return (
    <div inert className="relative flex h-36 w-60 max-w-full items-start">
      <Popover open>
        <PopoverTrigger className="min-h-6 text-sm">{trigger}</PopoverTrigger>
        <InPlacePopover>{children}</InPlacePopover>
      </Popover>
    </div>
  )
}

export function WatcherNames(): React.ReactElement {
  return (
    <ul>
      <li>Mira Okafor</li>
      <li>Jonas Lindqvist</li>
    </ul>
  )
}

export function Watchers(): React.ReactElement {
  return (
    <>
      <PopoverTitle>Watchers · 2</PopoverTitle>
      <PopoverDescription>Told when the record changes.</PopoverDescription>
      <WatcherNames />
    </>
  )
}
