import type * as React from "react"
import type { CanvasOptions } from "../../playground/playground-search.ts"

type LockupView = React.ComponentType<{ state: CanvasOptions["state"] }>

/** A lockup canvas: its lockup, or its States view. */
export function LockupViews({
  title,
  Lockup,
  States,
  options,
}: {
  title: string
  Lockup: LockupView
  States: LockupView
  options: CanvasOptions
}): React.ReactElement {
  return (
    <main className="p-4 sm:p-6">
      <h1 className="sr-only">{title}</h1>
      {options.view === "states" ? (
        <States state={options.state} />
      ) : (
        <>
          <h2 className="sr-only">Lockup</h2>
          <Lockup state={options.state} />
        </>
      )}
    </main>
  )
}
