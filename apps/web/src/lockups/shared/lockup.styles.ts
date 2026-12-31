import { cn } from "@/lib/cn.ts"

export const linkLine = "rounded-none border-current/30 border-b hover:border-current"

export const linkHit =
  "relative after:absolute after:inset-x-0 after:top-1/2 after:h-hit-min after:-translate-y-1/2 pointer-coarse:after:h-hit-coarse"

export const entityNameLine =
  "[&_[data-slot=entity-name]]:border-b [&_[data-slot=entity-name]]:border-transparent [&:hover_[data-slot=entity-name]]:border-current"

export const textLink = cn(
  "inline-flex items-center rounded-sm font-medium focus-visible:outline-2 focus-visible:outline-ring",
  linkLine,
  linkHit
)

/** A preview card drawn open in a specimen: pass it to `Card`, as `PreviewCardContent` does. */
export const previewCardSpecimen =
  "w-60 bg-popover text-popover-foreground shadow-popover **:data-[slot=card-description]:whitespace-normal **:data-[slot=card-name]:line-clamp-none"

export const cardSurface =
  "w-60 rounded-lg bg-popover p-3 text-popover-foreground text-xs shadow-popover outline-hidden ring-1 ring-border ring-inset"
