import { mergeProps } from "@base-ui/react/merge-props"
import { Tabs as BaseTabs } from "@base-ui/react/tabs"
import { useRender } from "@base-ui/react/use-render"
import type * as React from "react"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip"
import { cn } from "@/lib/cn"
import { pressFeedback } from "@/lib/press-feedback"

/** The name screen readers give the set: a label, or the `id` of the heading that names it. */
type Naming =
  | { "aria-label": string; "aria-labelledby"?: undefined }
  | { "aria-labelledby": string; "aria-label"?: undefined }

type Orientation = "horizontal" | "vertical"

const listClass =
  "flex shrink-0 [--tabs-bar-size:--spacing(0.75)] [--tabs-bar-space:--spacing(1.75)] data-[orientation=horizontal]:scroll-px-8 data-[orientation=horizontal]:overflow-x-auto data-[orientation=horizontal]:[scrollbar-width:none]"

const trackClass = "relative isolate flex gap-run"

const tabClass = cn(
  "relative isolate inline-flex min-h-8 shrink-0 cursor-pointer select-none items-center gap-related rounded-sm border border-transparent font-medium text-body text-muted-foreground",
  "hover:text-foreground aria-[current=page]:text-foreground data-active:text-foreground data-pressed:text-foreground",
  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
  "data-disabled:cursor-not-allowed data-disabled:text-muted-foreground/50",
  "pointer-coarse:min-h-hit-coarse pointer-coarse:min-w-hit-coarse [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0"
)

const labelledClass = cn(tabClass, "px-3 has-data-[icon=inline-start]:ps-2.5")

const iconOnlyClass = cn(tabClass, "w-8 pointer-coarse:w-hit-coarse")

function tabLook(label: string | undefined): string {
  return label === undefined ? labelledClass : iconOnlyClass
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

function isFocusWithoutArrowKey(event: Event): boolean {
  if (!(event instanceof FocusEvent && event.target instanceof HTMLElement)) {
    return false
  }
  const tab = event.target.closest<HTMLElement>("[data-slot=tabs-tab]")
  const isFromList =
    event.relatedTarget instanceof Node &&
    tab?.closest("[role=tablist]")?.contains(event.relatedTarget) === true
  return tab?.dataset.held !== undefined || !isFromList
}

/**
 * Views of one subject in one place, with one open at a time. Each view holds content no other tab
 * repeats; to filter or redraw part of one view, use a segmented control. A tab opens when the
 * pointer is released on it, so releasing off it opens nothing. When each view has its own address,
 * use {@link TabsNav}.
 */
export function Tabs({ className, onValueChange, ...props }: TabsProps): React.ReactElement {
  return (
    <BaseTabs.Root
      data-slot="tabs"
      className={cn(
        "flex min-w-0 flex-col gap-section data-[orientation=vertical]:flex-row",
        className
      )}
      onValueChange={(value, details) => {
        if (isFocusWithoutArrowKey(details.event)) {
          details.cancel()
          return
        }
        onValueChange?.(value, details)
      }}
      {...props}
    />
  )
}

type Track = {
  /** Draws a hairline along the list's outer edge, under the bar. Defaults to `true`. */
  track?: boolean | undefined
}

/** Props for {@link TabsList}. */
export type TabsListProps = Omit<BaseTabs.List.Props, "aria-label" | "aria-labelledby"> &
  Naming &
  Track

/**
 * The tabs, as one tab stop. Arrow keys move between them and open each one they reach; set
 * `activateOnFocus={false}` when a view takes time to load, so Enter or Space opens it. A
 * horizontal list wider than its space scrolls sideways and fades at the edge that hides tabs; on a
 * surface other than the page, set `--tabs-surface` to its colour so the fade matches.
 */
export function TabsList({
  track = true,
  activateOnFocus = true,
  className,
  children,
  ...props
}: TabsListProps): React.ReactElement {
  return (
    <BaseTabs.List
      data-slot="tabs-list"
      data-track={track ? "" : undefined}
      activateOnFocus={activateOnFocus}
      className={cn(listClass, className)}
      {...props}
    >
      <div data-slot="tabs-track" className={trackClass}>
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

/** Props for {@link TabsTab}. */
export type TabsTabProps = Omit<BaseTabs.Tab.Props, "aria-label"> & IconOnly

/**
 * Opens the panel with the same `value`. Holds text, an icon before it marked
 * `data-icon="inline-start"`, and a {@link TabsCount} after it; or only an icon, with `label`.
 */
export function TabsTab({
  label,
  className,
  children,
  ...props
}: TabsTabProps): React.ReactElement {
  const tab = (
    <BaseTabs.Tab
      {...mergeProps<typeof BaseTabs.Tab>({ ...pressFeedback, value: props.value }, props)}
      data-slot="tabs-tab"
      aria-label={label}
      className={(state) =>
        cn(tabLook(label), typeof className === "function" ? className(state) : className)
      }
    >
      {pressLayer}
      {children}
    </BaseTabs.Tab>
  )
  return label === undefined ? tab : <Named label={label}>{tab}</Named>
}

function Named({
  label,
  children,
}: {
  label: string
  children: React.ReactElement
}): React.ReactElement {
  return (
    <Tooltip>
      <TooltipTrigger render={children} />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

/** Props for {@link TabsPanel}. */
export type TabsPanelProps = BaseTabs.Panel.Props

/**
 * The view that the tab with the same `value` opens. It unmounts while closed; set `keepMounted`
 * to keep its state, such as a part-filled form.
 */
export function TabsPanel({ className, ...props }: TabsPanelProps): React.ReactElement {
  return (
    <BaseTabs.Panel
      data-slot="tabs-panel"
      className={cn(
        "min-w-0 flex-1 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className
      )}
      {...props}
    />
  )
}

/**
 * How many things the tab's view holds, after the tab's text and at the far edge of a vertical tab.
 * It shows the short form of any part with `data-abbreviation`, such as `Figure`'s `128K`, while
 * screen readers read the long form. Add the count's unit for screen readers in an `sr-only` span.
 */
export function TabsCount({
  render,
  className,
  ...props
}: useRender.ComponentProps<"span">): React.ReactElement {
  const count = useRender({
    defaultTagName: "span",
    render,
    state: { slot: "tabs-count" },
    props: mergeProps<"span">(
      {
        className: cn(
          "inline-flex items-center font-normal tabular-nums",
          "**:data-[abbreviation=long]:sr-only **:data-[abbreviation=short]:inline",
          className
        ),
      },
      props
    ),
  })
  return <> {count}</>
}

/** Props for {@link TabsNav}. */
export type TabsNavProps = Omit<useRender.ComponentProps<"nav">, "aria-label" | "aria-labelledby"> &
  Naming &
  Track & {
    /** Defaults to `horizontal`. */
    orientation?: Orientation | undefined
  }

/**
 * Tabs whose views each have their own address: a `<nav>` of links that looks like
 * {@link TabsList}, with no tab roles and a tab stop on each link. Spread `useTabIndicator` on it
 * so the fill and bar slide to the page that opens; without it they move at once.
 */
export function TabsNav({
  orientation = "horizontal",
  track = true,
  render,
  className,
  children,
  ...props
}: TabsNavProps): React.ReactElement {
  return useRender({
    defaultTagName: "nav",
    render,
    state: { slot: "tabs-nav", orientation, track },
    props: mergeProps<"nav">(
      {
        className: cn(listClass, className),
        children: (
          <div data-slot="tabs-track" className={trackClass}>
            {children}
            <span key={orientation} data-slot="tabs-indicator" aria-hidden="true" hidden>
              {indicatorParts}
            </span>
          </div>
        ),
      },
      props
    ),
  })
}

/** Props for {@link TabsLink}. */
export type TabsLinkProps = Omit<useRender.ComponentProps<"a">, "aria-label"> & IconOnly

/**
 * A link to one view, which holds what a {@link TabsTab} holds. Set `aria-current="page"` on the
 * link to the page that is open; a router's link passed as `render` may set it for you.
 */
export function TabsLink({
  label,
  render,
  className,
  children,
  ...props
}: TabsLinkProps): React.ReactElement {
  const link = useRender({
    defaultTagName: "a",
    render,
    state: { slot: "tabs-tab" },
    props: {
      ...mergeProps<"a">(
        {
          ...pressFeedback,
          className: cn(tabLook(label), className),
          children: (
            <>
              {pressLayer}
              {children}
            </>
          ),
        },
        props
      ),
      "aria-label": label,
    },
  })
  return label === undefined ? link : <Named label={label}>{link}</Named>
}
