import * as React from "react"
import { matchesKey } from "@/hooks/use-key-bindings"

/** A key held for the whole of a shortcut. */
export type HeldKey = "Alt" | "Control" | "Meta" | "Shift"

/** Options for {@link useKeyPress}. */
export type UseKeyPressOptions = {
  /** The keys that complete the shortcut, as `aria-keyshortcuts` names such as `"K"`. */
  keys: ReadonlyArray<string>
  /**
   * Keys held while every one of `keys` is pressed, in any order, together or one at a time.
   * Releasing one starts over. Without it, `keys` must all be down at once.
   */
  hold?: ReadonlyArray<HeldKey> | undefined
  /**
   * Runs when the shortcut is complete. It also stops the browser's own action for the first of
   * `keys`, and for every key after another of them.
   */
  onMatch?: (() => void) | undefined
}

type Attributes = {
  "data-pressed"?: ""
  "data-celebrate"?: ""
}

/** What {@link useKeyPress} returns. */
export type KeyPressFeedback = {
  /** Spread on the `KbdGroup`, or on a lone `Kbd` along with `keyProps`. */
  groupProps: Attributes & { onAnimationEnd: () => void }
  /** Spread on the `Kbd` that draws `key`. */
  keyProps: (key: string) => Attributes
  /** Draws the success sweep; call it once the action has succeeded. */
  celebrate: () => void
}

const matchDuration = 200

const textFields = `textarea, select, input:not(${[
  "button",
  "checkbox",
  "color",
  "file",
  "radio",
  "range",
  "reset",
  "submit",
]
  .map((type) => `[type="${type}"]`)
  .join(", ")})`

function typedKey(event: KeyboardEvent): string {
  const remapped = event.altKey && !/^[a-z0-9]$/i.test(event.key)
  const physical = remapped ? /^(?:Key|Digit)(.)$/.exec(event.code)?.[1] : undefined
  return physical ?? (event.key === " " ? "Space" : event.key)
}

function isTyping(event: KeyboardEvent): boolean {
  const { target } = event
  const altGraph = event.getModifierState("AltGraph")
  if (((event.ctrlKey || event.metaKey) && !altGraph) || !(target instanceof HTMLElement)) {
    return false
  }
  return target.isContentEditable || target.closest(textFields) !== null
}

/**
 * Follows the keyboard for one shortcut, so its `Kbd`s press down while their keys are held. It
 * listens on the window, ignores characters typed in a field and does not match a key press another
 * handler has already prevented.
 */
export function useKeyPress(options: UseKeyPressOptions): KeyPressFeedback {
  const [pressed, setPressed] = React.useState<ReadonlySet<string>>(new Set())
  const [matched, setMatched] = React.useState(false)
  const [celebrating, setCelebrating] = React.useState(false)
  const latest = React.useRef(options)

  React.useEffect(() => {
    latest.current = options
  })

  React.useEffect(() => {
    const down = new Map<string, string>()
    const seen = new Set<string>()
    const completed = new Set<string>()
    let timer: number | undefined

    const draw = () => setPressed(new Set(down.values()))

    const clear = () => {
      const held = down.size > 0
      down.clear()
      seen.clear()
      completed.clear()
      if (held) {
        draw()
      }
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (isTyping(event)) {
        return
      }
      const { keys, hold = [], onMatch } = latest.current
      const typed = typedKey(event)
      const name = typed.toLowerCase()
      const match = event.defaultPrevented
        ? undefined
        : keys.find((key) =>
            matchesKey(
              {
                key: typed,
                altKey: event.altKey,
                ctrlKey: event.ctrlKey,
                metaKey: event.metaKey,
                shiftKey: event.shiftKey,
              },
              [...hold, key].join("+")
            )
          )
      const claimed =
        match !== undefined &&
        (match === keys[0] || seen.size > 0 || (event.repeat && completed.has(match)))
      if (claimed && onMatch !== undefined) {
        event.preventDefault()
      }
      if (event.repeat) {
        return
      }
      if ([...hold, ...keys].some((key) => key.toLowerCase() === name)) {
        down.set(event.code || name, name)
        draw()
      }
      if (match === undefined) {
        return
      }
      seen.add(match)
      if (!keys.every((key) => seen.has(key))) {
        return
      }
      for (const key of keys) {
        completed.add(key)
      }
      seen.clear()
      setMatched(true)
      window.clearTimeout(timer)
      timer = window.setTimeout(() => setMatched(false), matchDuration)
      onMatch?.()
    }

    const onKeyUp = (event: KeyboardEvent) => {
      const { keys, hold = [] } = latest.current
      const typed = typedKey(event).toLowerCase()
      const id = event.code || typed
      const name = down.get(id) ?? typed
      if (name === "meta" || hold.some((key) => key.toLowerCase() === name)) {
        clear()
        return
      }
      if (hold.length === 0) {
        for (const key of keys) {
          if (key.toLowerCase() === name) {
            seen.delete(key)
          }
        }
      }
      for (const key of completed) {
        if (key.toLowerCase() === name) {
          completed.delete(key)
        }
      }
      if (down.delete(id)) {
        draw()
      }
    }

    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("keyup", onKeyUp)
    window.addEventListener("blur", clear)
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("keyup", onKeyUp)
      window.removeEventListener("blur", clear)
      window.clearTimeout(timer)
    }
  }, [])

  return {
    groupProps: {
      ...(matched ? { "data-pressed": "" } : {}),
      ...(celebrating ? { "data-celebrate": "" } : {}),
      onAnimationEnd: () => setCelebrating(false),
    },
    keyProps: (key) => (pressed.has(key.toLowerCase()) ? { "data-pressed": "" } : {}),
    celebrate: () =>
      setCelebrating(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches !== true),
  }
}
