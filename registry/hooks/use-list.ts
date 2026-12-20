import * as React from "react"
import {
  type Expansion,
  expansionKeys,
  type UseExpansionOptions,
  useExpansion,
} from "@/hooks/use-expansion"
import { createKeyDownHandler, type KeyBinding } from "@/hooks/use-key-bindings"
import { type Peek, peekKeys, type UsePeekOptions, usePeek } from "@/hooks/use-peek"
import {
  type RovingFocus,
  type RovingFocusItemProps,
  type RovingFocusMove,
  rovingFocusKeys,
  useRovingFocus,
} from "@/hooks/use-roving-focus"
import {
  type Selection,
  selectionKeys,
  type UseSelectionOptions,
  useSelection,
} from "@/hooks/use-selection"

/**
 * The keys `useList` binds by default, from the design rules: ↑ ↓ Home End move focus; ← moves from
 * a row to its group's header; Tab moves from a row to its `ListRowAction`, or into an open peek,
 * and from a group header to its `ListGroupAdd`; Space toggles peek; X or Shift+Space toggles
 * selection; Esc closes peek, then clears the selection; on a group header → expands the group,
 * then moves to its first row, and ← collapses it.
 */
export const listKeys = {
  next: rovingFocusKeys.next,
  previous: rovingFocusKeys.previous,
  first: rovingFocusKeys.first,
  last: rovingFocusKeys.last,
  parent: rovingFocusKeys.parent,
  action: rovingFocusKeys.action,
  peek: peekKeys.toggle,
  select: selectionKeys.toggle,
  close: peekKeys.close,
  expand: expansionKeys.expand,
  collapse: expansionKeys.collapse,
} as const

/** Shortcuts, in `aria-keyshortcuts` syntax, for each action in {@link listKeys}. */
export type ListKeys = { readonly [Action in keyof typeof listKeys]: ReadonlyArray<string> }

/** Options for {@link useList}. */
export type UseListOptions = UseSelectionOptions &
  UsePeekOptions &
  UseExpansionOptions & {
    /** Replaces the keys of any action in {@link listKeys}; pass `[]` to turn an action off. */
    keys?: Partial<ListKeys> | undefined
  }

type KeyDownProps = {
  "aria-keyshortcuts": string
  onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => void
}

/** Props for `ListRowLink`, the row's one focus target. */
export type ListRowLinkStateProps = RovingFocusItemProps &
  KeyDownProps & { "aria-expanded": boolean }

/** Props for `ListGroupTrigger`, the group header's one focus target. */
export type ListGroupTriggerStateProps = RovingFocusItemProps &
  KeyDownProps & { "aria-expanded": boolean; onClick: () => void }

/** Props for `ListPeek`. */
export type ListPeekStateProps = {
  open: boolean
  anchor: Element | null
  onOpenChange: (open: boolean, details: { event: Event }) => void
  ref: React.RefObject<HTMLDivElement | null>
}

/** What {@link useList} returns. */
export type ListInstance = {
  selection: Selection
  peek: Peek
  /** Collapsing a group through it also closes peek on a row inside the group. */
  expansion: Expansion
  /** Call `focus(value)` to move focus to a row or group header, such as after adding a row. */
  rovingFocus: RovingFocus
  getListProps: () => {
    ref: (element: HTMLElement | null) => void
    "data-roving-container": ""
    onFocus: (event: React.FocusEvent<HTMLElement>) => void
    onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => void
  }
  getRowProps: (value: string) => { selected: boolean; peeked: boolean }
  getRowLinkProps: (value: string) => ListRowLinkStateProps
  /** Props for `ListRowPeek`: a press focuses the row, then toggles its peek. */
  getPeekTriggerProps: (value: string) => { "aria-expanded": boolean; onClick: () => void }
  getGroupProps: (value: string) => { expanded: boolean }
  /**
   * `value` shares one namespace with the row values, so it must differ from each of them. `values`
   * are the group's selectable rows, which X on its header selects together.
   */
  getGroupTriggerProps: (value: string, values: ReadonlyArray<string>) => ListGroupTriggerStateProps
  getPeekProps: () => ListPeekStateProps
}

const rowSelector = '[data-slot="list-row"]'
const headerSelector = '[data-slot="list-group-header"]'
const linkSelector = '[data-slot="list-row-link"]'
const triggerSelector = '[data-slot="list-group-trigger"]'
const selectSelector = '[data-slot="list-row-select"]'
const addSelector = '[data-slot="list-group-add"]:not([disabled])'
const actionSelector = "[data-list-row-action]:not([disabled])"
const peekFocusSelector = "a[href], button:not([disabled]), input:not([disabled]), [tabindex='0']"

const useIsoLayoutEffect = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect

function byValue(selector: string, value: string): string {
  return `${selector}[data-roving-value="${CSS.escape(value)}"]`
}

function groupOf(element: Element | null | undefined): Element | null {
  return element?.closest('[data-slot="list-group"]') ?? null
}

function lineOf(element: Element): Element | null {
  return element.closest(`${rowSelector}, ${headerSelector}`)
}

function isOwn(event: React.KeyboardEvent<HTMLElement>): boolean {
  return event.target === event.currentTarget
}

function hasSelect(event: React.KeyboardEvent<HTMLElement>): boolean {
  return isOwn(event) && lineOf(event.currentTarget)?.querySelector(selectSelector) != null
}

function rovingValueOf(element: Element | null | undefined): string | undefined {
  return element instanceof HTMLElement ? element.dataset.rovingValue : undefined
}

const moves: ReadonlyArray<RovingFocusMove> = ["next", "previous", "first", "last"]

function shortcuts(...groups: ReadonlyArray<ReadonlyArray<string>>): string {
  return [...new Set(groups.flat())].join(" ")
}

/**
 * Wires a `List`: holds its selection, peek and expanded groups, makes it one tab stop, and binds
 * the {@link listKeys}. It coordinates them: Esc closes peek before it clears the selection, an open
 * peek follows focus to the next row, and collapsing a group closes peek on a row inside it. Spread
 * each getter's props onto the part it names; leave a getter out to leave its behaviour out.
 */
export function useList({ keys: keysOption, ...options }: UseListOptions = {}): ListInstance {
  const selection = useSelection(options)
  const peek = usePeek(options)
  const expansion = useExpansion(options)
  const rovingFocus = useRovingFocus()
  const keys: ListKeys = {
    ...listKeys,
    ...Object.fromEntries(
      Object.entries(keysOption ?? {}).filter(([, value]) => value !== undefined)
    ),
  }
  const rootRef = React.useRef<HTMLElement | null>(null)
  const peekRef = React.useRef<HTMLDivElement | null>(null)
  const [anchor, setAnchor] = React.useState<Element | null>(null)
  const containerRef = rovingFocus.getContainerProps().ref
  const setRoot = React.useCallback(
    (element: HTMLElement | null) => {
      rootRef.current = element
      containerRef(element)
    },
    [containerRef]
  )

  useIsoLayoutEffect(() => {
    const row =
      peek.peekValue === null
        ? null
        : (rootRef.current
            ?.querySelector(byValue(linkSelector, peek.peekValue))
            ?.closest(rowSelector) ?? null)
    setAnchor((previous) => (previous === row ? previous : row))
  })

  function peekTarget(): HTMLElement | null {
    return peekRef.current?.querySelector<HTMLElement>(peekFocusSelector) ?? null
  }

  function followFocus(value: string | null) {
    if (value !== null && rootRef.current?.querySelector(byValue(linkSelector, value)) != null) {
      peek.follow(value)
    }
  }

  function focusAndFollow(element: Element | null | undefined) {
    const value = rovingValueOf(element)
    if (value !== undefined) {
      followFocus(rovingFocus.focus(value))
    }
  }

  function setExpanded(value: string, expand: boolean) {
    if (!expand) {
      const group = groupOf(rootRef.current?.querySelector(byValue(triggerSelector, value)))
      const holds = (rowValue: string | null) =>
        rowValue !== null && group?.querySelector(byValue(linkSelector, rowValue)) != null
      if (holds(peek.peekValue)) {
        peek.close()
      }
      if (holds(rovingFocus.activeValue)) {
        rovingFocus.setActive(value)
      }
    }
    expansion.setExpanded(value, expand)
  }

  const toggleExpanded = (value: string) => setExpanded(value, !expansion.isExpanded(value))
  const getExpansionTriggerProps = (value: string) => ({
    "aria-expanded": expansion.isExpanded(value),
    onClick: () => toggleExpanded(value),
  })

  function moveBindings(from: string): ReadonlyArray<KeyBinding> {
    return moves.map((to) => ({
      keys: keys[to],
      when: isOwn,
      run: () => followFocus(rovingFocus.move(to, from)),
    }))
  }

  const closeBindings: ReadonlyArray<KeyBinding> = [
    {
      keys: keys.close,
      preventDefault: false,
      when: (event) => isOwn(event) && peek.peekValue !== null,
      run: peek.close,
    },
    {
      keys: keys.close,
      preventDefault: false,
      when: (event) => isOwn(event) && selection.selectedValues.length > 0,
      run: selection.clear,
    },
  ]

  function rowTabTarget(event: React.KeyboardEvent<HTMLElement>): HTMLElement | null {
    return lineOf(event.currentTarget)?.querySelector<HTMLElement>(actionSelector) ?? peekTarget()
  }

  function addTarget(event: React.KeyboardEvent<HTMLElement>): HTMLElement | null {
    return lineOf(event.currentTarget)?.querySelector<HTMLElement>(addSelector) ?? null
  }

  const navKeys = [...keys.previous, ...keys.next, ...keys.first, ...keys.last, ...keys.close]
  const rowShortcuts = shortcuts(keys.peek, keys.select, navKeys)
  const groupShortcuts = shortcuts(
    ["Enter", "Space"],
    keys.select,
    keys.collapse,
    keys.expand,
    navKeys,
    keys.action
  )

  const onListKeyDown = createKeyDownHandler([
    {
      keys: keys.action,
      when: (event) =>
        event.target instanceof Element &&
        event.target.matches(actionSelector) &&
        peekTarget() !== null,
      run: () => peekTarget()?.focus(),
    },
  ])

  return {
    selection,
    peek,
    expansion: {
      ...expansion,
      setExpanded,
      toggle: toggleExpanded,
      getTriggerProps: getExpansionTriggerProps,
    },
    rovingFocus,
    getListProps: () => ({
      ref: setRoot,
      "data-roving-container": "",
      onFocus: (event) => {
        if (event.target instanceof Element && event.target.matches(actionSelector)) {
          const value = rovingValueOf(
            event.target.closest(rowSelector)?.querySelector(linkSelector)
          )
          if (value !== undefined) {
            rovingFocus.setActive(value)
          }
        }
      },
      onKeyDown: onListKeyDown,
    }),
    getRowProps: (value) => ({
      selected: selection.isSelected(value),
      peeked: peek.isPeeked(value),
    }),
    getRowLinkProps: (value) => ({
      ...rovingFocus.getItemProps(value),
      "aria-expanded": peek.isPeeked(value),
      "aria-keyshortcuts": rowShortcuts,
      onKeyDown: createKeyDownHandler([
        { keys: keys.peek, when: isOwn, run: () => peek.toggle(value) },
        { keys: keys.select, when: hasSelect, run: () => selection.toggle([value]) },
        {
          keys: keys.parent,
          when: (event) => isOwn(event) && groupOf(event.currentTarget) !== null,
          run: (event) =>
            focusAndFollow(groupOf(event.currentTarget)?.querySelector(triggerSelector)),
        },
        ...moveBindings(value),
        ...closeBindings,
        {
          keys: keys.action,
          when: (event) => isOwn(event) && rowTabTarget(event) !== null,
          run: (event) => rowTabTarget(event)?.focus(),
        },
      ]),
    }),
    getPeekTriggerProps: (value) => ({
      ...peek.getTriggerProps(value),
      onClick: () => {
        rovingFocus.focus(value)
        peek.toggle(value)
      },
    }),
    getGroupProps: (value) => ({ expanded: expansion.isExpanded(value) }),
    getGroupTriggerProps: (value, values) => ({
      ...rovingFocus.getItemProps(value),
      ...getExpansionTriggerProps(value),
      "aria-keyshortcuts": groupShortcuts,
      onKeyDown: createKeyDownHandler([
        { keys: keys.select, when: hasSelect, run: () => selection.toggle(values) },
        {
          keys: keys.expand,
          when: isOwn,
          run: (event) =>
            expansion.isExpanded(value)
              ? focusAndFollow(groupOf(event.currentTarget)?.querySelector(linkSelector))
              : setExpanded(value, true),
        },
        { keys: keys.collapse, when: isOwn, run: () => setExpanded(value, false) },
        ...moveBindings(value),
        ...closeBindings,
        {
          keys: keys.action,
          when: (event) => isOwn(event) && addTarget(event) !== null,
          run: (event) => addTarget(event)?.focus(),
        },
      ]),
    }),
    getPeekProps: () => ({
      open: peek.peekValue !== null && anchor !== null,
      anchor,
      ref: peekRef,
      onOpenChange: (open, details) => {
        const target = details.event.target
        if (open || (target instanceof Node && rootRef.current?.contains(target) === true)) {
          return
        }
        if (peek.peekValue !== null && peekRef.current?.contains(document.activeElement) === true) {
          rovingFocus.focus(peek.peekValue)
        }
        peek.close()
      },
    }),
  }
}
