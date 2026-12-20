import * as React from "react"

/** Options for {@link useControllableState}. */
export type UseControllableStateOptions<TValue> = {
  /** The controlled value. Pass `undefined` to let the hook hold the value. */
  value: TValue | undefined
  /** The value the hook holds first when `value` is `undefined`. */
  defaultValue: TValue
  /** Called with every value passed to the setter, whether or not the value is controlled. */
  onChange?: ((value: TValue) => void) | undefined
}

/** A value for the setter, or a function from the latest value to the next one. */
export type ControllableStateUpdate<TValue> = TValue | ((previous: TValue) => TValue)

const useIsoLayoutEffect = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect

function isUpdater<TValue>(
  next: ControllableStateUpdate<TValue>
): next is (previous: TValue) => TValue {
  return typeof next === "function"
}

/**
 * Holds a value the caller can control. While `value` is `undefined` the hook keeps the value
 * itself, starting from `defaultValue`; otherwise it returns `value` and only calls `onChange`.
 * Pass the setter a function to update from the latest value, so two updates in one event both
 * apply. `TValue` must not itself be a function.
 */
export function useControllableState<TValue>({
  value,
  defaultValue,
  onChange,
}: UseControllableStateOptions<TValue>): readonly [
  TValue,
  (next: ControllableStateUpdate<TValue>) => void,
] {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue)
  const isControlled = value !== undefined
  const current = isControlled ? value : uncontrolled
  const latest = React.useRef(current)

  useIsoLayoutEffect(() => {
    latest.current = current
  })

  function setValue(next: ControllableStateUpdate<TValue>) {
    const resolved = isUpdater(next) ? next(latest.current) : next
    latest.current = resolved
    if (!isControlled) {
      setUncontrolled(resolved)
    }
    onChange?.(resolved)
  }

  return [current, setValue]
}
