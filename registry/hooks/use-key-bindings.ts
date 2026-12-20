import type * as React from "react"

/** One action and the keys that run it. */
export type KeyBinding = {
  /**
   * Shortcuts in `aria-keyshortcuts` syntax, such as `"X"`, `"Shift+Space"` or `"ArrowDown"`. A
   * single character, such as `"X"` or `"?"`, matches with or without Shift unless the shortcut
   * names Shift.
   */
  keys: ReadonlyArray<string>
  run: (event: React.KeyboardEvent<HTMLElement>) => void
  /** Whether a matching key press also calls `preventDefault`. Defaults to `true`. */
  preventDefault?: boolean
}

type KeyPress = Pick<KeyboardEvent, "key" | "altKey" | "ctrlKey" | "metaKey" | "shiftKey">

/** Whether `event` is the key press `shortcut` names, in `aria-keyshortcuts` syntax. */
export function matchesKey(event: KeyPress, shortcut: string): boolean {
  const parts = shortcut.split("+")
  const key = parts.at(-1) ?? ""
  const modifiers = new Set(parts.slice(0, -1))
  const pressed = event.key === " " ? "Space" : event.key
  const isCharacter = key.length === 1
  if (isCharacter ? pressed.toLowerCase() !== key.toLowerCase() : pressed !== key) {
    return false
  }
  if (
    event.altKey !== modifiers.has("Alt") ||
    event.ctrlKey !== modifiers.has("Control") ||
    event.metaKey !== modifiers.has("Meta")
  ) {
    return false
  }
  return (isCharacter && !modifiers.has("Shift")) || event.shiftKey === modifiers.has("Shift")
}

/**
 * Runs the first binding whose keys match a key press, and skips key presses another handler has
 * already prevented. Pass the design rules' keys, such as `selectionKeys.toggle`, or your own.
 */
export function useKeyBindings(bindings: ReadonlyArray<KeyBinding>): {
  onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => void
} {
  return {
    onKeyDown: (event) => {
      if (event.defaultPrevented) {
        return
      }
      const binding = bindings.find((candidate) =>
        candidate.keys.some((shortcut) => matchesKey(event, shortcut))
      )
      if (binding === undefined) {
        return
      }
      if (binding.preventDefault !== false) {
        event.preventDefault()
      }
      binding.run(event)
    },
  }
}
