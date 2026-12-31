import { Popover } from "@base-ui/react/popover"
import * as React from "react"
import { Toast, type ToastProps, ToastProvider, useToastManager } from "@/components/toast.tsx"
import { cn } from "@/lib/cn.ts"

export type ToastOptions = Parameters<ReturnType<typeof useToastManager>["add"]>[0]

const stageViewport =
  "absolute z-0 [--toaster-width:100%] data-[align=end]:right-0 data-[side=bottom]:bottom-0"

const spreadGap = 8

const peekStep = 10

function Raise({ toasts }: { toasts: ReadonlyArray<ToastOptions> }): null {
  const { add } = useToastManager()
  React.useEffect(() => {
    for (const [index, toast] of [...toasts.entries()].reverse()) {
      add({ timeout: 0, ...toast, id: `specimen-${index}` })
    }
  }, [add, toasts])
  return null
}

function heightOf(heights: ReadonlyArray<number>, expanded: boolean): number {
  const [front = 0] = heights
  const behind = Math.max(heights.length - 1, 0)
  return expanded
    ? heights.reduce((sum, height) => sum + height, behind * spreadGap)
    : front + behind * peekStep
}

function expectedHeight({ description, actionProps }: ToastOptions): number {
  return 46 + (description === undefined ? 0 : 16) + (actionProps === undefined ? 0 : 32)
}

function stackHeight(stage: HTMLElement): number {
  const roots = Array.from(stage.querySelectorAll<HTMLElement>("[data-slot=toast]"))
  const heights = roots.map(
    (root) => root.querySelector<HTMLElement>(":scope > div")?.offsetHeight ?? 0
  )
  return heightOf(heights, roots[0]?.hasAttribute("data-expanded") ?? false)
}

export function ToastStage({
  toasts,
  expanded = false,
  className,
  onDraw,
  "aria-live": live = "off",
  "aria-label": label = "Example notifications",
}: {
  toasts: ReadonlyArray<ToastOptions>
  expanded?: boolean
  className?: string
  onDraw?: (stage: HTMLElement) => void
  "aria-live"?: ToastProps["aria-live"]
  "aria-label"?: string
}): React.ReactElement {
  const [stage, setStage] = React.useState<HTMLDivElement | null>(null)
  const [height, setHeight] = React.useState(() => heightOf(toasts.map(expectedHeight), expanded))

  React.useEffect(() => {
    if (stage === null) {
      return
    }
    let spread = false
    function draw(node: HTMLDivElement) {
      const viewport = node.querySelector("[data-slot=toast-viewport]")
      if (expanded && !spread && node.querySelector("[data-slot=toast]") !== null) {
        spread = true
        viewport?.dispatchEvent(new MouseEvent("mousemove", { bubbles: true }))
      }
      if (node.querySelector("[data-slot=toast]") !== null) {
        setHeight(stackHeight(node))
      }
      onDraw?.(node)
    }
    let frame = 0
    const observer = new MutationObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => draw(stage))
    })
    observer.observe(stage, {
      subtree: true,
      childList: true,
      attributeFilter: ["data-expanded", "style"],
    })
    frame = requestAnimationFrame(() => draw(stage))
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [stage, expanded, onDraw])

  return (
    <div ref={setStage} className="relative w-full min-w-0 max-w-peek" style={{ height }}>
      <ToastProvider>
        <Raise toasts={toasts} />
        <Popover.Root>
          <Popover.Portal keepMounted container={stage}>
            <Toast aria-live={live} aria-label={label} className={cn(stageViewport, className)} />
          </Popover.Portal>
        </Popover.Root>
      </ToastProvider>
    </div>
  )
}
