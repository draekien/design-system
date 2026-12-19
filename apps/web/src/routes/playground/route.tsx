import { createFileRoute, Outlet } from "@tanstack/react-router"
import * as React from "react"
import { cn } from "@/lib/cn.ts"
import { PlaygroundNav } from "../../playground/playground-nav.tsx"
import { focusRing } from "../../playground/playground-styles.ts"

export const Route = createFileRoute("/playground")({
  component: PlaygroundLayout,
})

function PlaygroundLayout() {
  const mainId = React.useId()
  return (
    <div className="min-h-svh lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
      <a
        href={`#${mainId}`}
        className={cn(
          "fixed top-2 left-2 z-popover -translate-y-16 rounded-md bg-background px-3 py-2 font-medium text-body shadow-popover focus:translate-y-0 motion-safe:transition-transform",
          focusRing
        )}
      >
        Skip to content
      </a>
      <PlaygroundNav />
      <main id={mainId} tabIndex={-1} className="isolate min-w-0 outline-hidden">
        <Outlet />
      </main>
    </div>
  )
}
