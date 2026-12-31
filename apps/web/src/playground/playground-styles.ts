import { cn } from "@/lib/cn.ts"
import { linkHit, linkLine } from "../lockups/shared/lockup.styles.ts"

export const focusRing =
  "outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"

export const textLink = cn("rounded-sm font-medium text-foreground", linkLine, linkHit, focusRing)

export const inlineCode = "font-mono text-[0.875em]"

export const segmentItem = cn(
  "inline-flex min-h-7 pointer-coarse:min-h-hit-coarse items-center justify-center gap-1.5 rounded-md px-2.5 font-medium text-muted-foreground text-xs transition-colors hover:text-foreground aria-[current=true]:bg-background aria-[current=true]:text-foreground aria-[current=true]:shadow-[0_1px_2px_rgb(0_0_0/0.08),0_0_0_1px_var(--border)] aria-pressed:bg-background aria-pressed:text-foreground aria-pressed:shadow-[0_1px_2px_rgb(0_0_0/0.08),0_0_0_1px_var(--border)]",
  focusRing
)

export const frameSurface =
  "overflow-hidden rounded-xl border bg-card shadow-[0_1px_2px_rgb(0_0_0/0.04),0_16px_40px_-20px_rgb(0_0_0/0.14)]"
