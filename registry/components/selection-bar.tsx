import { Menu } from "@base-ui/react/menu"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import * as React from "react"
import { Button, type ButtonProps } from "@/components/button"
import { Tooltip, TooltipContent, TooltipShortcut, TooltipTrigger } from "@/components/tooltip"
import { cn } from "@/lib/cn"

const PendingContext = React.createContext(false)

type UpToTwo = React.ReactElement | readonly [React.ReactElement, React.ReactElement | null]

/** Props for {@link SelectionBar}. */
export type SelectionBarProps = Omit<useRender.ComponentProps<"section">, "children"> &
  Readonly<{
    /** How many records are selected. At 0 the bar is not drawn. */
    count: number
    /** Names the bar's region for screen readers, such as `Selected invoices`. */
    label: string
    /**
     * What screen readers hear, instead of `{count} selected`: name the records, or the work that
     * is running. The live region stays mounted at a count of 0, so pass `""` to say nothing.
     */
    announcement?: string | undefined
    /**
     * Set while an action runs: every `SelectionBarAction` and the menu stay focusable and ignore
     * presses. Clear stays enabled. Set `loading` on the action that is running.
     */
    pending?: boolean | undefined
    /** Runs when Clear is pressed. Spread `useSelectionClear` to clear on Esc too. */
    onClear: () => void
    /** The key that clears, in `aria-keyshortcuts` syntax; Clear names it. */
    clearShortcut?: string | undefined
    /** A `SelectionBarActions`, a `SelectionBarMenu`, or both in that order. */
    children?: UpToTwo | undefined
  }>

function Divider({ className }: { className?: string }): React.ReactElement {
  return <span aria-hidden="true" className={cn("mx-1 h-4 w-px shrink-0 bg-border", className)} />
}

function CloseIcon(): React.ReactElement {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M4 4l8 8M12 4l-8 8"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}

function MoreIcon(): React.ReactElement {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="3.5" cy="8" r="1.25" fill="currentColor" />
      <circle cx="8" cy="8" r="1.25" fill="currentColor" />
      <circle cx="12.5" cy="8" r="1.25" fill="currentColor" />
    </svg>
  )
}

const clearClass = "text-muted-foreground hover:text-foreground"

/**
 * The bar fixed to the bottom of the viewport while records are selected: the count, at most two
 * actions, a menu and Clear, on one row. It covers what is under it, so leave space below your
 * content while records are selected. Actions that do not fit scroll; the menu and Clear stay on
 * screen. Below the `hide` width Clear draws as a cross, and below
 * the `bar-abbreviate` width the count draws as a number that screen readers still read in full.
 * `className` lands on the element that positions the bar; `render` replaces the bar itself. Move
 * focus yourself when the bar closes.
 */
export function SelectionBar({
  count,
  label,
  announcement,
  pending = false,
  onClear,
  clearShortcut,
  className,
  render,
  children,
  ...props
}: SelectionBarProps): React.ReactElement {
  const status = announcement ?? (count > 0 ? `${count} selected` : "")
  const bar = useRender({
    defaultTagName: "section",
    render,
    state: { slot: "selection-bar" },
    props: mergeProps<"section">(
      {
        "aria-label": label,
        className:
          "pointer-events-auto relative flex max-w-full items-center gap-run rounded-lg border bg-background p-1 shadow-popover",
        children: (
          <>
            <span className="shrink-0 px-2.5 text-sm tabular-nums @max-bar-abbreviate:px-2">
              {count}
              <span className="@max-bar-abbreviate:sr-only"> selected</span>
            </span>
            <Divider />
            <PendingContext.Provider value={pending}>{children}</PendingContext.Provider>
            <Divider className="@max-bar-abbreviate:hidden" />
            <Button
              variant="ghost"
              onClick={onClear}
              aria-keyshortcuts={clearShortcut}
              className={cn(clearClass, "@max-hide:hidden")}
            >
              Clear
              {clearShortcut === undefined ? null : (
                <>
                  {" "}
                  <TooltipShortcut
                    keys={clearShortcut}
                    className="inline-flex h-5 min-w-5 items-center justify-center rounded-sm border bg-background px-1 text-foreground text-micro pointer-coarse:hidden"
                  />
                </>
              )}
            </Button>
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Clear"
                    aria-keyshortcuts={clearShortcut}
                    onClick={onClear}
                    className={cn(clearClass, "hidden @max-hide:inline-flex")}
                  />
                }
              >
                <CloseIcon />
              </TooltipTrigger>
              <TooltipContent shortcut={clearShortcut}>Clear</TooltipContent>
            </Tooltip>
          </>
        ),
      },
      props
    ),
  })

  return (
    <>
      <p role="status" className="sr-only">
        {status}
      </p>
      {count > 0 ? (
        <div
          className={cn(
            "@container pointer-events-none fixed inset-x-0 bottom-section z-popover",
            className
          )}
        >
          <div className="flex justify-center px-section @max-hide:px-related @max-bar-abbreviate:px-1">
            {bar}
          </div>
        </div>
      ) : null}
    </>
  )
}

/** Props for {@link SelectionBarActions}. */
export type SelectionBarActionsProps = Omit<useRender.ComponentProps<"div">, "children"> &
  Readonly<{
    /**
     * One or two `SelectionBarAction`s. Write a conditional second one as `shown ? … : null`; a
     * third belongs in `SelectionBarMenu`.
     */
    children: UpToTwo
  }>

/** The bar's actions, ahead of its menu. */
export function SelectionBarActions({
  render,
  className,
  ...props
}: SelectionBarActionsProps): React.ReactElement {
  return useRender({
    defaultTagName: "div",
    render,
    state: { slot: "selection-bar-actions" },
    props: mergeProps<"div">(
      {
        className: cn(
          "-m-1 flex min-w-0 items-center gap-run overflow-x-auto p-1 [scrollbar-width:none]",
          className
        ),
      },
      props
    ),
  })
}

/** Props for {@link SelectionBarAction}. */
export type SelectionBarActionProps = Omit<
  ButtonProps,
  "variant" | "color" | "size" | "focusableWhenDisabled" | "confirmation"
> &
  Readonly<{
    /** Spread from `useHoldAction` or `useConfirmAction`, as on `Button`. */
    confirmation?: ButtonProps["confirmation"]
  }>

/** A ghost `Button` for one of the bar's actions. It stays focusable while disabled. */
export function SelectionBarAction({
  disabled = false,
  className,
  ...props
}: SelectionBarActionProps): React.ReactElement {
  const pending = React.useContext(PendingContext)
  return (
    <Button
      variant="ghost"
      disabled={disabled || pending}
      focusableWhenDisabled
      className={cn(
        "@max-bar-abbreviate:px-2 @max-bar-abbreviate:has-data-[align=inline-end]:pe-2 @max-bar-abbreviate:has-data-[align=inline-start]:ps-2",
        className
      )}
      {...props}
    />
  )
}

/** Props for {@link SelectionBarMenu}. */
export type SelectionBarMenuProps = Omit<Menu.Popup.Props, "className"> &
  Pick<Menu.Root.Props, "open" | "defaultOpen" | "onOpenChange" | "modal"> &
  Readonly<{
    className?: string | undefined
    /** Names the menu's button and its tooltip. Defaults to `Show actions`. */
    label?: string | undefined
    /** Where the menu is portalled; the document body by default. */
    container?: Menu.Portal.Props["container"]
  }>

/**
 * The button that opens the bar's remaining actions, and their menu. Put destructive items last,
 * after a `SelectionBarMenuSeparator`. `className` and `render` land on the menu.
 */
export function SelectionBarMenu({
  label = "Show actions",
  container,
  open,
  defaultOpen,
  onOpenChange,
  modal,
  className,
  children,
  ...props
}: SelectionBarMenuProps): React.ReactElement {
  const pending = React.useContext(PendingContext)
  return (
    <Menu.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange} modal={modal}>
      <Menu.Trigger
        disabled={pending}
        render={(triggerProps, state) => (
          <Tooltip disabled={state.open}>
            <TooltipTrigger
              {...triggerProps}
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={label}
                  disabled={pending}
                  focusableWhenDisabled
                />
              }
            >
              <MoreIcon />
            </TooltipTrigger>
            <TooltipContent>{label}</TooltipContent>
          </Tooltip>
        )}
      />
      <Menu.Portal container={container}>
        <Menu.Positioner side="top" align="end" sideOffset={8} className="z-popover">
          <Menu.Popup
            data-slot="selection-bar-menu"
            className={cn(
              "flex w-48 flex-col gap-run rounded-lg border bg-background p-1 shadow-popover outline-hidden",
              className
            )}
            {...props}
          >
            {children}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}

/** Props for {@link SelectionBarMenuItem}. */
export type SelectionBarMenuItemProps = Omit<Menu.Item.Props, "className" | "color"> &
  Readonly<{
    className?: string | undefined
    /** `destructive` draws the item in red, for an action that removes or cannot be undone. */
    color?: "neutral" | "destructive" | undefined
  }>

/** One action in the bar's menu. */
export function SelectionBarMenuItem({
  color = "neutral",
  className,
  ...props
}: SelectionBarMenuItemProps): React.ReactElement {
  return (
    <Menu.Item
      data-slot="selection-bar-menu-item"
      data-color={color}
      className={cn(
        "flex min-h-8 w-full cursor-default items-center rounded-sm px-2 text-left text-sm outline-hidden data-disabled:opacity-50 data-highlighted:bg-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-solid focus-visible:outline-ring pointer-coarse:min-h-11",
        color === "destructive" && "text-destructive",
        className
      )}
      {...props}
    />
  )
}

/** Props for {@link SelectionBarMenuSeparator}. */
export type SelectionBarMenuSeparatorProps = Omit<Menu.Separator.Props, "className"> &
  Readonly<{ className?: string | undefined }>

/** The line before the menu's destructive items. */
export function SelectionBarMenuSeparator({
  className,
  ...props
}: SelectionBarMenuSeparatorProps): React.ReactElement {
  return <Menu.Separator className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />
}
