import { mergeProps } from "@base-ui/react/merge-props"
import { Tabs as BaseTabs } from "@base-ui/react/tabs"
import { useRender } from "@base-ui/react/use-render"
import * as React from "react"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip"
import { cn } from "@/lib/cn"
import { pressFeedback } from "@/lib/press-feedback"

/** The name screen readers give the set: a label, or the `id` of the heading that names it. */
type Naming =
  | { "aria-label": string; "aria-labelledby"?: undefined }
  | { "aria-labelledby": string; "aria-label"?: undefined }

const listClass =
  "flex shrink-0 [--tabs-bar-size:--spacing(0.75)] [--tabs-bar-space:--spacing(1.75)] data-[orientation=horizontal]:scroll-px-8 data-[orientation=horizontal]:overflow-x-auto data-[orientation=horizontal]:[scrollbar-width:none]"

const trackClass = "relative isolate flex gap-run"

const tabClass = cn(
  "relative isolate inline-flex min-h-8 shrink-0 cursor-pointer select-none items-center gap-related rounded-sm border border-transparent font-medium text-body text-muted-foreground",
  "hover:text-foreground data-active:text-foreground data-pressing:text-foreground",
  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
  "data-disabled:cursor-not-allowed data-disabled:text-muted-foreground/50",
  "pointer-coarse:min-h-hit-coarse pointer-coarse:min-w-hit-coarse [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0"
)

const labelledClass = cn(tabClass, "px-3 has-data-[slot=tab-media]:ps-2.5")

const iconOnlyClass = cn(tabClass, "w-8 justify-center pointer-coarse:w-hit-coarse")

function tabLook(label: string | undefined): string {
  return label === undefined ? labelledClass : iconOnlyClass
}

function classIn<TState>(
  base: string,
  className: string | ((state: TState) => string | undefined) | undefined
): string | ((state: TState) => string) {
  return typeof className === "function"
    ? (state) => cn(base, className(state))
    : cn(base, className)
}

const pressLayer = <span data-slot="press-layer" aria-hidden="true" />

const indicatorParts = (
  <>
    <span data-slot="tabs-fill">
      <span data-slot="tabs-clip" />
    </span>
    <span data-slot="tabs-bar">
      <span data-slot="tabs-clip" />
    </span>
  </>
)

/** Props for {@link Tabs}. */
export type TabsProps = BaseTabs.Root.Props

const moveKeys = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"])

const moveMark = {
  onKeyDownCapture({ key, currentTarget }: React.KeyboardEvent<HTMLElement>): void {
    if (moveKeys.has(key)) {
      currentTarget.dataset.moving = ""
    }
  },
  onKeyUpCapture({ currentTarget }: React.KeyboardEvent<HTMLElement>): void {
    delete currentTarget.dataset.moving
  },
  onPointerDownCapture({ currentTarget }: React.PointerEvent<HTMLElement>): void {
    delete currentTarget.dataset.moving
  },
}

function isFocusWithoutMoveKey(event: Event): boolean {
  return (
    event instanceof FocusEvent &&
    event.target instanceof Element &&
    event.target.closest("[data-slot=tab-group][data-moving]") === null
  )
}

function revealOpenTab(list: HTMLElement): void {
  const tab = list.querySelector("[data-slot=tab-item][data-active]")?.getBoundingClientRect()
  if (tab === undefined) {
    return
  }
  const view = list.getBoundingClientRect()
  const fade = Number.parseFloat(getComputedStyle(list).scrollPaddingLeft) || 0
  list.scrollLeft +=
    Math.max(tab.right + fade - view.right, 0) + Math.min(tab.left - fade - view.left, 0)
  list.scrollTop += Math.max(tab.bottom - view.bottom, 0) + Math.min(tab.top - view.top, 0)
}

function keepOpenTabInView(track: HTMLElement | null): (() => void) | undefined {
  const list = track?.parentElement
  if (track === null || list == null) {
    return
  }
  let frame = 0
  const revealBeforePaint = () => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => revealOpenTab(list))
  }
  const changes = new MutationObserver(revealBeforePaint)
  changes.observe(track, { attributeFilter: ["data-active"], subtree: true })
  revealBeforePaint()
  return () => {
    cancelAnimationFrame(frame)
    changes.disconnect()
  }
}

function linkOf(event: Event): HTMLAnchorElement | null {
  return event.target instanceof Element
    ? event.target.closest<HTMLAnchorElement>("a[href][data-slot=tab-item]")
    : null
}

function opensElsewhere(event: Event): boolean {
  return (
    event instanceof MouseEvent &&
    (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
  )
}

/**
 * Views of one subject in one place, with one open at a time. Each view holds content no other tab
 * repeats; to filter or redraw part of one view, use a segmented control. A tab opens when the
 * pointer is released on it, so releasing off it opens nothing.
 * To keep the open view in the address, as a path or a query string, render each {@link TabItem} as
 * a link and set `value` from the address.
 */
export function Tabs({ className, onValueChange, ...props }: TabsProps): React.ReactElement {
  return (
    <BaseTabs.Root
      data-slot="tabs"
      className={classIn(
        "flex min-w-0 flex-col gap-section data-[orientation=vertical]:flex-row",
        className
      )}
      onValueChange={(value, details) => {
        const { event } = details
        const link = linkOf(event)
        if (isFocusWithoutMoveKey(event) || (link !== null && opensElsewhere(event))) {
          details.cancel()
          return
        }
        if (link !== null && event instanceof FocusEvent) {
          details.cancel()
          link.click()
          return
        }
        onValueChange?.(value, details)
      }}
      {...props}
    />
  )
}

/** Props for {@link TabGroup}. */
export type TabGroupProps = Omit<BaseTabs.List.Props, "aria-label" | "aria-labelledby"> &
  Naming & {
    /** Draws a hairline along the list's outer edge, under the bar. Defaults to `true`. */
    track?: boolean | undefined
  }

/**
 * The tabs, as one tab stop. Arrow keys move between them and open each one they reach; set
 * `activateOnFocus={false}` when a view takes time to load, so Enter or Space opens it. A
 * horizontal list wider than its space scrolls sideways and fades at the edge that hides tabs; on a
 * surface other than the page, set `--tabs-surface` to its colour so the fade matches. Put space
 * around it with a margin or on its parent: padding on it moves the fill and bar off the open tab.
 */
export function TabGroup({
  track = true,
  activateOnFocus = true,
  className,
  children,
  ...props
}: TabGroupProps): React.ReactElement {
  return (
    <BaseTabs.List
      {...mergeProps<typeof BaseTabs.List>(moveMark, props)}
      data-slot="tab-group"
      data-track={track ? "" : undefined}
      activateOnFocus={activateOnFocus}
      className={classIn(listClass, className)}
    >
      <div ref={keepOpenTabInView} data-slot="tabs-track" className={trackClass}>
        {children}
        <BaseTabs.Indicator data-slot="tabs-indicator">{indicatorParts}</BaseTabs.Indicator>
      </div>
    </BaseTabs.List>
  )
}

type IconOnly = {
  /** Names a tab that holds only an icon, for screen readers and in a tooltip. Leave it out when the tab has text. */
  label?: string | undefined
}

function drawsButton(render: BaseTabs.Tab.Props["render"]): boolean {
  return render === undefined || (React.isValidElement(render) && render.type === "button")
}

/** Props for {@link TabItem}. */
export type TabItemProps = Omit<BaseTabs.Tab.Props, "aria-label"> & IconOnly

/**
 * Opens the {@link TabContent} with the same `value`. Holds a {@link TabLabel}, with a
 * {@link TabMedia} before it and a {@link TabAddon} after it where they help; or only a
 * {@link TabMedia}, with `label`. To make it a link, pass one through `render`, such as
 * `<a href="?view=files" />` or a router's link: a click or an arrow key follows it, and a click
 * with Ctrl, ⌘ or Shift opens it elsewhere and leaves this tab closed. A plain `<a>` loads the page
 * again, so set `activateOnFocus={false}` on {@link TabGroup} with it. Set `nativeButton` when
 * `render` is a component that draws a `<button>`.
 */
export function TabItem({
  label,
  className,
  children,
  ...props
}: TabItemProps): React.ReactElement {
  const tab = (
    <BaseTabs.Tab
      {...mergeProps<typeof BaseTabs.Tab>({ ...pressFeedback, value: props.value }, props)}
      data-slot="tab-item"
      nativeButton={props.nativeButton ?? drawsButton(props.render)}
      aria-label={label}
      className={classIn(tabLook(label), className)}
    >
      {pressLayer}
      {children}
    </BaseTabs.Tab>
  )
  return label === undefined ? (
    tab
  ) : (
    <Tooltip>
      <TooltipTrigger render={tab} />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

/** Props for {@link TabContent}. */
export type TabContentProps = BaseTabs.Panel.Props

/**
 * The view that the tab with the same `value` opens. It unmounts while closed; set `keepMounted`
 * to keep its state, such as a part-filled form.
 */
export function TabContent({ className, ...props }: TabContentProps): React.ReactElement {
  return (
    <BaseTabs.Panel
      data-slot="tab-content"
      className={classIn(
        "min-w-0 flex-1 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className
      )}
      {...props}
    />
  )
}

/** One icon, before the {@link TabLabel} or alone. It is hidden from screen readers: the label names the tab. */
export function TabMedia({
  render,
  className,
  ...props
}: useRender.ComponentProps<"span">): React.ReactElement {
  return useRender({
    defaultTagName: "span",
    render,
    state: { slot: "tab-media" },
    props: mergeProps<"span">(
      {
        "aria-hidden": true,
        className: cn("flex shrink-0 items-center justify-center", className),
      },
      props
    ),
  })
}

/** The view's name in words, such as "Invoices". */
export function TabLabel({
  render,
  ...props
}: useRender.ComponentProps<"span">): React.ReactElement {
  return useRender({
    defaultTagName: "span",
    render,
    state: { slot: "tab-label" },
    props,
  })
}

/**
 * Content after a tab's {@link TabLabel}, such as how many things its view holds, at the far edge
 * of a vertical tab. It shows the short form of any part with `data-abbreviation`, such as `Figure`'s `128K`, while
 * screen readers read the long form. Add the count's unit for screen readers in an `sr-only` span.
 */
export function TabAddon({
  render,
  className,
  ...props
}: useRender.ComponentProps<"span">): React.ReactElement {
  const addon = useRender({
    defaultTagName: "span",
    render,
    state: { slot: "tab-addon" },
    props: mergeProps<"span">(
      {
        className: cn(
          "inline-flex items-center gap-1 font-normal tabular-nums",
          "**:data-[abbreviation=long]:sr-only **:data-[abbreviation=short]:inline",
          className
        ),
      },
      props
    ),
  })
  return <> {addon}</>
}
