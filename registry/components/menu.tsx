import { Menu as BaseMenu } from "@base-ui/react/menu"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import * as React from "react"
import { cn } from "@/lib/cn"

const DepthContext = React.createContext(0)

function openAtCheckedChoice(list: HTMLDivElement | null): (() => void) | undefined {
  const popup = list?.parentElement
  if (!(list && popup)) {
    return undefined
  }
  let frame = 0
  const stop = () => {
    cancelAnimationFrame(frame)
    popup.removeEventListener("keydown", stop)
    popup.removeEventListener("pointermove", stop)
    popup.removeEventListener("focusin", showNextFrame)
  }
  const show = () => {
    const choice = list.querySelector<HTMLElement>('[role="menuitemradio"][aria-checked="true"]')
    if (!choice) {
      stop()
      return
    }
    list.scrollTop = choice.offsetTop - (list.clientHeight - choice.offsetHeight) / 2
    if (popup.contains(popup.ownerDocument.activeElement)) {
      stop()
      choice.focus({ preventScroll: true })
    } else {
      popup.addEventListener("focusin", showNextFrame)
    }
  }
  const showNextFrame = () => {
    popup.removeEventListener("focusin", showNextFrame)
    frame = requestAnimationFrame(show)
  }
  popup.addEventListener("keydown", stop)
  popup.addEventListener("pointermove", stop)
  frame = requestAnimationFrame(showNextFrame)
  return stop
}

function lastClosedSibling(popup: HTMLElement): HTMLElement | undefined {
  const closing = popup.ownerDocument.querySelectorAll<HTMLElement>(
    `[data-slot="menu-content"][data-submenu="${popup.dataset.submenu}"][data-ending-style]`
  )
  return Array.from(closing)
    .filter((other) => other !== popup)
    .sort((one, other) => Number(other.dataset.closedAt) - Number(one.dataset.closedAt))[0]
}

function slideFromClosingSubmenu(node: HTMLSpanElement | null): (() => void) | undefined {
  const popup = node?.parentElement
  if (!popup) {
    return undefined
  }
  let frame = 0
  const slide = () => {
    frame = requestAnimationFrame(() => {
      const sibling = lastClosedSibling(popup)
      if (sibling === undefined) {
        return
      }
      popup.removeAttribute("data-handoff")
      const from = sibling.getBoundingClientRect()
      const to = popup.getBoundingClientRect()
      popup.style.setProperty("--menu-slide-x", `${from.left - to.left}px`)
      popup.style.setProperty("--menu-slide-y", `${from.top - to.top}px`)
      popup.setAttribute("data-handoff", "")
    })
  }
  const settle = (event: AnimationEvent) => {
    if (event.target === popup && event.animationName === "menu-slide") {
      popup.removeAttribute("data-handoff")
    }
  }
  const closing = new MutationObserver(() => {
    if (popup.hasAttribute("data-ending-style")) {
      popup.dataset.closedAt = String(performance.now())
    } else {
      slide()
    }
  })
  closing.observe(popup, { attributeFilter: ["data-ending-style"] })
  popup.addEventListener("animationend", settle)
  slide()
  return () => {
    cancelAnimationFrame(frame)
    closing.disconnect()
    popup.removeEventListener("animationend", settle)
  }
}

/**
 * A list of actions or choices, opened by pressing its `MenuTrigger`. Controls that stay on screen
 * are not a menu. Draw a line between two sets of items with `Separator`. A menu with a checked
 * `MenuRadioItem` opens scrolled to it, with that item highlighted.
 */
export function Menu<Payload>(props: BaseMenu.Root.Props<Payload>): React.ReactElement {
  return (
    <DepthContext.Provider value={0}>
      <BaseMenu.Root {...props} />
    </DepthContext.Provider>
  )
}

/**
 * The control that opens its `Menu`, a `<button>` unless you pass another through `render`, such as
 * `render={<Button />}`. A trigger that shows only an icon needs an `aria-label` and a tooltip.
 */
export function MenuTrigger<Payload>(props: BaseMenu.Trigger.Props<Payload>): React.ReactElement {
  const slot = props.render === undefined ? { "data-slot": "menu-trigger" } : {}
  return <BaseMenu.Trigger {...slot} {...props} />
}

const popupClass =
  "group/menu relative flex max-h-96 min-h-0 min-w-48 max-w-80 flex-col rounded-lg text-popover-foreground outline-none transition-opacity duration-quick data-ending-style:opacity-99 motion-reduce:transition-none [&_[data-slot=separator]]:-mx-1 [&_[data-slot=separator]]:my-1"

const unfurlClass = cn(
  "[--unfurl-bottom:0%] [--unfurl-end:0%] [--unfurl-start:0%] [--unfurl-top:0%] [--unfurl-x:calc((1-var(--menu-unfurl-width))*100%)]",
  "data-[side=bottom]:[--unfurl-bottom:100%] data-[side=top]:[--unfurl-top:100%]",
  "data-[side=inline-end]:[--unfurl-end:var(--unfurl-x)] data-[side=inline-start]:[--unfurl-start:var(--unfurl-x)] data-[side=left]:[--unfurl-start:var(--unfurl-x)] data-[side=right]:[--unfurl-end:var(--unfurl-x)]",
  "rtl:data-[side=left]:[--unfurl-end:var(--unfurl-x)] rtl:data-[side=left]:[--unfurl-start:0%] rtl:data-[side=right]:[--unfurl-end:0%] rtl:data-[side=right]:[--unfurl-start:var(--unfurl-x)]",
  "[&:is([data-side=bottom],[data-side=top])[data-align=end]]:[--unfurl-start:var(--unfurl-x)] [&:is([data-side=bottom],[data-side=top])[data-align=start]]:[--unfurl-end:var(--unfurl-x)]",
  "[&:not([data-side=bottom],[data-side=top])[data-align=end]]:[--unfurl-top:100%] [&:not([data-side=bottom],[data-side=top])[data-align=start]]:[--unfurl-bottom:100%]",
  "[--unfurl-clip:inset(var(--unfurl-top)_var(--unfurl-end)_var(--unfurl-bottom)_var(--unfurl-start)_round_var(--radius-lg))] rtl:[--unfurl-clip:inset(var(--unfurl-top)_var(--unfurl-start)_var(--unfurl-bottom)_var(--unfurl-end)_round_var(--radius-lg))]"
)

const unfurlTiming =
  "ease-out [transition-duration:var(--transition-duration-quick),calc(var(--transition-duration-quick)/2)] group-data-ending-style/menu:[transition-duration:var(--transition-duration-quick)] group-data-ending-style/menu:ease-in group-data-ending-style/menu:opacity-0 group-data-starting-style/menu:opacity-0 motion-reduce:transition-none"

const surfaceClass = cn(
  "pointer-events-none absolute inset-0 rounded-lg bg-popover shadow-popover ring-1 ring-border ring-inset transition-[inset,opacity] forced-colors:border",
  "group-data-ending-style/menu:start-(--unfurl-start) group-data-ending-style/menu:end-(--unfurl-end) group-data-ending-style/menu:top-(--unfurl-top) group-data-ending-style/menu:bottom-(--unfurl-bottom)",
  "group-data-starting-style/menu:start-(--unfurl-start) group-data-starting-style/menu:end-(--unfurl-end) group-data-starting-style/menu:top-(--unfurl-top) group-data-starting-style/menu:bottom-(--unfurl-bottom)",
  unfurlTiming
)

const listClass = cn(
  "relative flex min-h-0 flex-col gap-run overflow-y-auto overflow-x-hidden rounded-lg p-1 scroll-py-10 transition-[clip-path,opacity] [clip-path:inset(0_round_var(--radius-lg))]",
  "group-data-ending-style/menu:[clip-path:var(--unfurl-clip)] group-data-starting-style/menu:[clip-path:var(--unfurl-clip)]",
  unfurlTiming
)

/** Props for {@link MenuContent}. */
export type MenuContentProps = Omit<BaseMenu.Popup.Props, "className"> &
  Pick<BaseMenu.Positioner.Props, "align" | "side" | "sideOffset"> &
  Pick<BaseMenu.Portal.Props, "container"> & {
    className?: string | undefined
  }

/**
 * The surface that holds the items, 4px below the start of its trigger, or beside its
 * `MenuSubmenuTrigger`. It is between 12rem and 20rem wide and at most 24rem high, less where the
 * screen has less room, and then scrolls. Inside a dialog, pass the dialog as `container`.
 */
export function MenuContent({
  align = "start",
  side,
  sideOffset = 4,
  container,
  className,
  children,
  ...props
}: MenuContentProps): React.ReactElement {
  const depth = React.useContext(DepthContext)
  const isSubmenu = depth > 0
  return (
    <BaseMenu.Portal container={container}>
      <BaseMenu.Positioner
        align={align}
        alignOffset={isSubmenu ? -4 : 0}
        side={side ?? (isSubmenu ? "inline-end" : "bottom")}
        sideOffset={sideOffset}
        className="z-popover flex max-h-(--available-height) max-w-(--available-width) flex-col"
      >
        <BaseMenu.Popup
          data-slot="menu-content"
          data-submenu={isSubmenu ? depth : undefined}
          className={cn(
            popupClass,
            unfurlClass,
            isSubmenu && "data-[side=bottom]:ms-3 data-[side=top]:ms-3",
            className
          )}
          {...props}
        >
          <span
            ref={isSubmenu ? slideFromClosingSubmenu : undefined}
            aria-hidden={true}
            data-slot="menu-surface"
            className={surfaceClass}
          />
          <div ref={openAtCheckedChoice} data-slot="menu-list" className={listClass}>
            {children}
          </div>
        </BaseMenu.Popup>
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  )
}

const groupClass = "flex shrink-0 flex-col gap-run"

/** Props for {@link MenuGroup}. */
export type MenuGroupProps = Omit<BaseMenu.Group.Props, "className"> & {
  className?: string | undefined
}

/** Related items. Name it with a `MenuGroupLabel`, or with `aria-label` where no label shows. */
export function MenuGroup({ className, ...props }: MenuGroupProps): React.ReactElement {
  return <BaseMenu.Group data-slot="menu-group" className={cn(groupClass, className)} {...props} />
}

/** Props for {@link MenuGroupLabel}. */
export type MenuGroupLabelProps = Omit<BaseMenu.GroupLabel.Props, "className"> & {
  className?: string | undefined
}

/** The header of a `MenuGroup` or `MenuRadioGroup`, which it names. It is one line and truncates. */
export function MenuGroupLabel({
  className,
  children,
  ...props
}: MenuGroupLabelProps): React.ReactElement {
  return (
    <BaseMenu.GroupLabel
      data-slot="menu-group-label"
      className={cn(
        "sticky top-0 z-raised -mx-0.75 shrink-0 bg-popover px-2.75 py-1 text-label text-muted-foreground before:absolute before:inset-x-0 before:bottom-full before:h-0.75 before:bg-popover",
        className
      )}
      {...props}
    >
      <span className="block truncate">{children}</span>
    </BaseMenu.GroupLabel>
  )
}

type ItemColor = "neutral" | "destructive"

type ItemLook = {
  className?: string | undefined
  /** `destructive` draws the item in red, for an action that removes or cannot be undone. */
  color?: ItemColor | undefined
}

function itemClass(color: ItemColor, className: string | undefined): string {
  return cn(
    "flex min-h-8 w-full shrink-0 cursor-default select-none items-center gap-related whitespace-nowrap rounded-sm px-2 text-start text-sm outline-none pointer-coarse:min-h-hit-coarse [&>svg]:size-4 [&>svg]:shrink-0",
    "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid data-disabled:[&>:not([data-slot=menu-item-addon])]:opacity-50 data-highlighted:bg-muted data-popup-open:bg-muted data-disabled:data-highlighted:bg-transparent",
    "forced-colors:data-highlighted:outline-2 forced-colors:data-highlighted:-outline-offset-2 forced-colors:data-highlighted:outline-solid",
    color === "destructive" && "text-destructive",
    className
  )
}

function content(children: React.ReactNode): React.ReactNode {
  const parts = React.Children.toArray(children)
  const isText = parts.every((part) => typeof part === "string" || typeof part === "number")
  return isText && parts.length > 0 ? <MenuItemLabel>{children}</MenuItemLabel> : children
}

/** Props for {@link MenuItem}. */
export type MenuItemProps = Omit<BaseMenu.Item.Props, "className" | "color"> & ItemLook

/**
 * An action. Pressing it runs `onClick` and closes the menu. Its children are a string, or
 * `MenuItemMedia`, `MenuItemLabel`, `MenuItemAddon` and
 * `MenuItemShortcut`.
 */
export function MenuItem({
  color = "neutral",
  className,
  children,
  ...props
}: MenuItemProps): React.ReactElement {
  return (
    <BaseMenu.Item
      data-slot="menu-item"
      data-color={color}
      className={itemClass(color, className)}
      {...props}
    >
      {content(children)}
    </BaseMenu.Item>
  )
}

/** Props for {@link MenuLinkItem}. */
export type MenuLinkItemProps = Omit<BaseMenu.LinkItem.Props, "className" | "color"> & ItemLook

/**
 * A link to another page, an `<a>`; pass a router's link as `render`. Pressing it closes the menu.
 * It cannot be disabled.
 */
export function MenuLinkItem({
  color = "neutral",
  closeOnClick = true,
  className,
  children,
  ...props
}: MenuLinkItemProps): React.ReactElement {
  return (
    <BaseMenu.LinkItem
      data-slot="menu-link-item"
      data-color={color}
      closeOnClick={closeOnClick}
      className={itemClass(color, cn("cursor-pointer", className))}
      {...props}
    >
      {content(children)}
    </BaseMenu.LinkItem>
  )
}

function Glyph({ d, className }: { d: string; className?: string }): React.ReactElement {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={className}>
      <path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}

const tickSlotClass = "ms-auto flex size-4 shrink-0 [&_svg]:size-4"

/** Props for {@link MenuCheckboxItem}. */
export type MenuCheckboxItemProps = Omit<BaseMenu.CheckboxItem.Props, "className" | "color"> & {
  className?: string | undefined
}

/**
 * A choice that is on or off by itself. Pressing it leaves the menu open; a tick at its end shows
 * that it is on.
 */
export function MenuCheckboxItem({
  className,
  children,
  ...props
}: MenuCheckboxItemProps): React.ReactElement {
  return (
    <BaseMenu.CheckboxItem
      data-slot="menu-checkbox-item"
      className={itemClass("neutral", className)}
      {...props}
    >
      {content(children)}
      <span className={tickSlotClass}>
        <BaseMenu.CheckboxItemIndicator>
          <Glyph d="M3.5 8.5l3 3 6-7" />
        </BaseMenu.CheckboxItemIndicator>
      </span>
    </BaseMenu.CheckboxItem>
  )
}

/** Props for {@link MenuRadioGroup}. */
export type MenuRadioGroupProps = Omit<BaseMenu.RadioGroup.Props, "className"> & {
  className?: string | undefined
}

/**
 * Items of which one is chosen, held in `value`. Name it with a `MenuGroupLabel` inside it, or with
 * `aria-label`.
 */
export function MenuRadioGroup({ className, ...props }: MenuRadioGroupProps): React.ReactElement {
  return (
    <BaseMenu.RadioGroup
      data-slot="menu-radio-group"
      className={cn(groupClass, className)}
      {...props}
    />
  )
}

/** Props for {@link MenuRadioItem}. */
export type MenuRadioItemProps = Omit<BaseMenu.RadioItem.Props, "className" | "color"> & {
  className?: string | undefined
}

/**
 * One choice in a `MenuRadioGroup`. Pressing it leaves the menu open. When choosing one value
 * finishes the task, such as a priority, pass `closeOnClick`.
 */
export function MenuRadioItem({
  className,
  children,
  ...props
}: MenuRadioItemProps): React.ReactElement {
  return (
    <BaseMenu.RadioItem
      data-slot="menu-radio-item"
      className={itemClass("neutral", className)}
      {...props}
    >
      {content(children)}
      <span className={tickSlotClass}>
        <BaseMenu.RadioItemIndicator>
          <Glyph d="M3.5 8.5l3 3 6-7" />
        </BaseMenu.RadioItemIndicator>
      </span>
    </BaseMenu.RadioItem>
  )
}

/** A menu inside a menu: a `MenuSubmenuTrigger` and its own `MenuContent`. */
export function MenuSubmenu(props: BaseMenu.SubmenuRoot.Props): React.ReactElement {
  const depth = React.useContext(DepthContext)
  return (
    <DepthContext.Provider value={depth + 1}>
      <BaseMenu.SubmenuRoot {...props} />
    </DepthContext.Provider>
  )
}

/** Props for {@link MenuSubmenuTrigger}. */
export type MenuSubmenuTriggerProps = Omit<BaseMenu.SubmenuTrigger.Props, "className" | "color"> & {
  className?: string | undefined
}

/**
 * The item that opens its `MenuSubmenu`, on hover, press or the arrow key pointing at it. It draws
 * a chevron at its end. Hover opens it with no delay, and where a sibling submenu is open, the new
 * one slides from its place.
 */
export function MenuSubmenuTrigger({
  className,
  children,
  delay = 0,
  ...props
}: MenuSubmenuTriggerProps): React.ReactElement {
  return (
    <BaseMenu.SubmenuTrigger
      data-slot="menu-submenu-trigger"
      className={itemClass("neutral", className)}
      delay={delay}
      {...props}
    >
      {content(children)}
      <Glyph d="M6 4l4 4-4 4" className="ms-auto rtl:rotate-180" />
    </BaseMenu.SubmenuTrigger>
  )
}

/** Props for {@link MenuItemMedia}. */
export type MenuItemMediaProps = useRender.ComponentProps<"span">

/** An item's icon, before its label. Give it to every item in a menu or to none. */
export function MenuItemMedia({
  render,
  className,
  ...props
}: MenuItemMediaProps): React.ReactElement {
  return useRender({
    defaultTagName: "span",
    render,
    state: { slot: "menu-item-media" },
    props: mergeProps<"span">(
      { "aria-hidden": true, className: cn("inline-flex shrink-0 [&_svg]:size-4", className) },
      props
    ),
  })
}

/** Props for {@link MenuItemLabel}. */
export type MenuItemLabelProps = useRender.ComponentProps<"span">

/** An item's text, on one line; it truncates. Needed beside the item's other parts. */
export function MenuItemLabel({
  render,
  className,
  ...props
}: MenuItemLabelProps): React.ReactElement {
  return useRender({
    defaultTagName: "span",
    render,
    state: { slot: "menu-item-label" },
    props: mergeProps<"span">({ className: cn("min-w-0 flex-1 truncate", className) }, props),
  })
}

/** Props for {@link MenuItemAddon}. */
export type MenuItemAddonProps = useRender.ComponentProps<"span">

/**
 * Text at an item's end, such as a count or why the item is disabled. It is one line, at most half
 * the item's width, and truncates. Show keys with `MenuItemShortcut`.
 */
export function MenuItemAddon({
  render,
  className,
  ...props
}: MenuItemAddonProps): React.ReactElement {
  return useRender({
    defaultTagName: "span",
    render,
    state: { slot: "menu-item-addon" },
    props: mergeProps<"span">(
      {
        className: cn(
          "ms-auto max-w-1/2 shrink-0 truncate ps-2 text-muted-foreground text-xs",
          className
        ),
      },
      props
    ),
  })
}

const symbolPath: Readonly<Record<string, string>> = {
  "⌘": "M3 3H6V6H3ZM3 3H1.8A1.4 1.4 0 1 1 3 1.8ZM6 3V1.8A1.4 1.4 0 1 1 7.2 3ZM6 6H7.2A1.4 1.4 0 1 1 6 7.2ZM3 6V7.2A1.4 1.4 0 1 1 1.8 6Z",
  "⇧": "M4.5 .5L8.5 4.5H6.5V8.5H2.5V4.5H.5Z",
  "⌥": "M0 1.5H3L6 7.5H9M6 1.5H9",
  "⌃": "M1 5L4.5 1.5L8 5",
  "⌫": "M3 1.5H9V7.5H3L0 4.5ZM4.5 3.2L7 5.8M7 3.2L4.5 5.8",
  "↵": "M8.5 1.5V5H1M3.5 2.5L1 5L3.5 7.5",
}

const symbols = Object.keys(symbolPath).join("")
const runPattern = new RegExp(`[${symbols}]|[^${symbols}]+`, "g")

function drawKeys(keys: string): React.ReactNode {
  return Array.from(keys.matchAll(runPattern), ({ 0: run, index }) => {
    const path = symbolPath[run]
    if (path === undefined) {
      return <span key={index}>{run}</span>
    }
    return (
      <svg key={index} viewBox="0 0 9 9" aria-hidden="true" className="size-2.25 overflow-visible">
        <path
          d={path}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    )
  })
}

/** Props for {@link MenuItemShortcut}. */
export type MenuItemShortcutProps = Omit<useRender.ComponentProps<"span">, "children"> & {
  /** The keys as one string, such as `"⇧C"` or `"⌘⌫"`. `⌘ ⇧ ⌥ ⌃ ⌫ ↵` are drawn as icons. */
  children: string
}

/**
 * The keys that run an item, at its end. It is hidden from screen readers, so give the item
 * `aria-keyshortcuts` too, and hidden on a touch screen. It only shows the keys: bind them yourself.
 */
export function MenuItemShortcut({
  render,
  className,
  children,
  ...props
}: MenuItemShortcutProps): React.ReactElement {
  return useRender({
    defaultTagName: "span",
    render,
    state: { slot: "menu-item-shortcut" },
    props: mergeProps<"span">(
      {
        "aria-hidden": true,
        className: cn(
          "ms-auto inline-flex h-4.5 min-w-4.5 shrink-0 items-center justify-center rounded-hint bg-foreground/6 px-1 text-hint text-muted-foreground pointer-coarse:hidden",
          className
        ),
        children: (
          <span dir="ltr" className="inline-flex items-center gap-0.75">
            {drawKeys(children)}
          </span>
        ),
      },
      props
    ),
  })
}
