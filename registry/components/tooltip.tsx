import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip"
import { useRender } from "@base-ui/react/use-render"
import * as React from "react"
import { cn } from "@/lib/cn"

/**
 * Names an icon-only control's action, and its key when it has one, 300ms after the pointer enters
 * the control or it takes focus; set another `delay` on `TooltipTrigger`. Set `disabled` to keep it
 * closed, such as while the control's own menu is open.
 */
export function Tooltip(props: BaseTooltip.Root.Props): React.ReactElement {
  return <BaseTooltip.Root {...props} />
}

type TriggerRender = BaseTooltip.Trigger.Props["render"]

function withControlProps(render: TriggerRender, disabled: boolean | undefined): TriggerRender {
  if (typeof render === "function") {
    return (props, state) => {
      const controlProps = { ...props, disabled }
      return render(controlProps, state)
    }
  }
  const element = render ?? <button type="button" />
  if (!React.isValidElement<{ type?: string; disabled?: boolean }>(element)) {
    return element
  }
  return React.cloneElement(element, {
    disabled: element.props.disabled ?? disabled,
    type: element.props.type ?? (element.type === "button" ? "button" : undefined),
  })
}

/**
 * The control the tooltip names, a `<button>` unless you pass another through `render`, such as a
 * `Button`, a `Checkbox` or a menu trigger. Give it an `aria-label` that matches the tooltip's text,
 * and `aria-keyshortcuts` when it has a key. `disabled` disables the control, whatever it renders,
 * and keeps the tooltip closed; a bare `<button>` passed through `render` gets `type="button"`.
 */
export function TooltipTrigger({
  render,
  disabled,
  delay = 300,
  ...props
}: BaseTooltip.Trigger.Props): React.ReactElement {
  return (
    <BaseTooltip.Trigger
      data-slot="tooltip-trigger"
      delay={delay}
      disabled={disabled}
      render={withControlProps(render, disabled)}
      {...props}
    />
  )
}

/** Props for {@link TooltipContent}. */
export type TooltipContentProps = BaseTooltip.Popup.Props &
  Readonly<{
    /** The control's key in `aria-keyshortcuts` syntax, drawn as a `TooltipShortcut` after the children; pass the same string to the trigger's `aria-keyshortcuts`. */
    shortcut?: string | undefined
  }>

/**
 * The tooltip's text, 4px above its trigger on the tooltip layer, which sits above menus, hover
 * cards and toasts. Hold the action in words, and pass `shortcut` when the control has a key, or
 * compose a `TooltipShortcut` yourself.
 */
export function TooltipContent({
  shortcut,
  className,
  children,
  ...props
}: TooltipContentProps): React.ReactElement {
  return (
    <BaseTooltip.Portal>
      <BaseTooltip.Positioner side="top" sideOffset={4} className="z-tooltip">
        <BaseTooltip.Popup
          data-slot="tooltip-content"
          className={cn(
            "flex items-center gap-related rounded-sm bg-foreground px-1.5 py-0.5 text-background text-xs",
            className
          )}
          {...props}
        >
          {children}
          {shortcut === undefined ? null : <TooltipShortcut keys={shortcut} />}
        </BaseTooltip.Popup>
      </BaseTooltip.Positioner>
    </BaseTooltip.Portal>
  )
}

const keyGlyphs: Readonly<Record<string, string>> = {
  ArrowUp: "↑",
  ArrowDown: "↓",
  ArrowLeft: "←",
  ArrowRight: "→",
  Escape: "Esc",
  Control: "Ctrl",
}

function formatShortcut(shortcut: string): string {
  return shortcut
    .split(" ")
    .map((combination) =>
      combination
        .split("+")
        .map((key) => keyGlyphs[key] ?? key)
        .join("+")
    )
    .join(" / ")
}

/** Props for {@link TooltipShortcut}. */
export type TooltipShortcutProps = Omit<useRender.ComponentProps<"kbd">, "children"> &
  Readonly<{
    /** The key in `aria-keyshortcuts` syntax, such as "Space", "X" or "ArrowRight"; pass the same string to the trigger's `aria-keyshortcuts`. */
    keys: string
  }>

/** The control's key, after the action in a `TooltipContent`, in a lighter colour than the action. */
export function TooltipShortcut({
  keys,
  render,
  className,
  ...props
}: TooltipShortcutProps): React.ReactElement {
  return useRender({
    defaultTagName: "kbd",
    render,
    state: { slot: "tooltip-shortcut" },
    props: {
      ...props,
      className: cn("font-sans text-background/70", className),
      children: formatShortcut(keys),
    },
  })
}
