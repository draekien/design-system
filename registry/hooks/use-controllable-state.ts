import {
  type StoreUpdate,
  silentSource,
  type UseControllableStoreOptions,
  useControllableStore,
  useStoreValue,
} from "@/hooks/use-store"

/** Options for {@link useControllableState}. */
export type UseControllableStateOptions<TValue> = UseControllableStoreOptions<TValue>

/** A value for the setter, or a function from the latest value to the next one. */
export type ControllableStateUpdate<TValue> = StoreUpdate<TValue>

/**
 * Holds a value the caller can control. While `value` is `undefined` the hook keeps the value
 * itself, starting from `defaultValue`; otherwise it returns `value` and only calls `onChange`.
 * Pass the setter a function to update from the latest value, so two updates in one event both
 * apply. `TValue` must not itself be a function. It renders again on every change; to render only
 * the components that read a value, use `useControllableStore` from `use-store`.
 */
export function useControllableState<TValue>(
  options: UseControllableStateOptions<TValue>
): readonly [TValue, (next: ControllableStateUpdate<TValue>) => void] {
  const store = useControllableStore(options)
  const isControlled = options.value !== undefined
  const held = useStoreValue(isControlled ? silentSource : store, store.get)
  return [options.value === undefined ? held : options.value, store.set]
}
