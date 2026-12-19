import * as React from "react"
import type { Located } from "./nav-tree.ts"

export type OpenFolders = {
  isOpen: (path: string) => boolean
  setOpen: (path: string, open: boolean) => void
}

/** Holds which folders are open: the folders on the way to the active file open whenever the active file changes, and stay as the user leaves them otherwise. */
export function useOpenFolders(located: Located | null): OpenFolders {
  const activePath = located?.file.path ?? null
  const [state, setState] = React.useState(() => ({
    activePath,
    open: new Set(located?.folderPaths ?? []),
  }))
  let current = state
  if (state.activePath !== activePath) {
    current = { activePath, open: new Set([...state.open, ...(located?.folderPaths ?? [])]) }
    setState(current)
  }
  return {
    isOpen: (path) => current.open.has(path),
    setOpen: (path, open) =>
      setState((previous) => {
        const next = new Set(previous.open)
        if (open) {
          next.add(path)
        } else {
          next.delete(path)
        }
        return { ...previous, open: next }
      }),
  }
}
