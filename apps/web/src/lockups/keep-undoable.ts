import type { ActionResult } from "./action-result.tsx"

/** The result that stays when the user moves on: only one that can still be undone. */
export function keepUndoable(result: ActionResult | null): ActionResult | null {
  return result?.kind === "undoable" ? result : null
}
