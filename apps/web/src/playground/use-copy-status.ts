import * as React from "react"

export type CopyState =
  | { status: "idle" | "pending" | "copied" }
  | { status: "failed"; error: unknown }

export type CopyStatus = CopyState["status"]

export function useCopyStatus(
  write: () => Promise<void>,
  { keepsFailure = false }: { keepsFailure?: boolean } = {}
): { state: CopyState; copy: () => void } {
  const [state, setState] = React.useState<CopyState>({ status: "idle" })

  React.useEffect(() => {
    const { status } = state
    if (status === "idle" || status === "pending" || (status === "failed" && keepsFailure)) {
      return
    }
    const timer = window.setTimeout(() => setState({ status: "idle" }), 4000)
    return () => window.clearTimeout(timer)
  }, [state, keepsFailure])

  async function run() {
    setState({ status: "pending" })
    try {
      await write()
      setState({ status: "copied" })
    } catch (error) {
      setState({ status: "failed", error })
    }
  }

  return { state, copy: () => void run() }
}
