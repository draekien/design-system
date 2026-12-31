import { cn } from "@/lib/cn.ts"

export const tableSurface =
  "overflow-hidden rounded-lg border bg-card text-card-foreground [--table-surface:var(--card)]"

export const tableFrame = `${tableSurface} @container`

export const selectPin = { side: "start", offset: 0 } as const
export const expandPin = { side: "start", offset: "var(--pin-expand,0px)" } as const
export const invoicePin = { side: "start", offset: "var(--pin-invoice,0px)" } as const
export const namePin = { side: "start", offset: "var(--pin-name,0px)" } as const

export function pinOffsets(isSelectable: boolean, hasInvoice: boolean): string {
  return cn(
    isSelectable
      ? "[--pin-expand:36px] [--pin-invoice:68px] pointer-coarse:[--pin-expand:56px] pointer-coarse:[--pin-invoice:108px] @max-hide:[--pin-expand:32px] @max-hide:[--pin-invoice:64px] @max-hide:pointer-coarse:[--pin-expand:52px] @max-hide:pointer-coarse:[--pin-invoice:104px]"
      : "[--pin-invoice:36px] pointer-coarse:[--pin-invoice:56px] @max-hide:[--pin-invoice:32px] @max-hide:pointer-coarse:[--pin-invoice:52px]",
    hasInvoice
      ? "[--pin-name:calc(var(--pin-invoice)+5rem)] @max-hide:[--pin-name:var(--pin-invoice)]"
      : "[--pin-name:var(--pin-invoice)]"
  )
}

export const controlCell = "w-0 px-1 first:pl-2 @max-hide:first:pl-1"

export function firstColumnInset(isSelectable: boolean): string {
  return isSelectable
    ? "pl-19 pointer-coarse:pl-29 @max-hide:pl-18 @max-hide:pointer-coarse:pl-28"
    : "pl-11 pointer-coarse:pl-16 @max-hide:pl-10 @max-hide:pointer-coarse:pl-15"
}

export const menuSurface =
  "flex w-48 flex-col gap-run rounded-lg border bg-background p-1 shadow-popover outline-hidden"

export const menuItem =
  "flex min-h-8 w-full cursor-default items-center rounded-sm px-2 text-left text-sm outline-hidden data-highlighted:bg-muted pointer-coarse:min-h-11"

export const menuDivider = "-mx-1 my-1 h-px bg-border"
