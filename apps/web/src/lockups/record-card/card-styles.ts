import { cn } from "@/lib/cn.ts"
import { linkHit, linkLine } from "../lockup-styles.ts"
/** The Retry link's line and hit area: 24px high, 44px on a coarse pointer. */
export const retryClass = cn(linkLine, linkHit)

/** Opens a menu or hover card 4px below its trigger, aligned to its start. */
export const belowTrigger = { side: "bottom", align: "start", sideOffset: 4 } as const
