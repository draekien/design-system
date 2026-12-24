import { Popover } from "@base-ui/react/popover"
import * as React from "react"
import { cn } from "@/lib/cn.ts"
import type { AnatomyPartDoc, Specification } from "../components/specification.ts"
import { focusRing } from "./playground-styles.ts"

type Side = "up" | "down"

type AnatomyState = {
  handle: ReturnType<typeof Popover.createHandle>
  parts: ReadonlyArray<AnatomyPartDoc>
  selected: number | null
  idPrefix: string
}

const AnatomyContext = React.createContext<AnatomyState | null>(null)

function useAnatomy(): AnatomyState {
  const state = React.useContext(AnatomyContext)
  if (state === null) {
    throw new Error("Draw anatomy parts inside Anatomy.")
  }
  return state
}

function partName(parts: ReadonlyArray<AnatomyPartDoc>, n: number): string {
  const part = parts[n - 1]
  if (part === undefined) {
    throw new Error(`The anatomy lists no part ${n}.`)
  }
  return part.name
}

function Callout({
  n,
  side,
  stemClassName,
}: {
  n: number
  side: Side
  stemClassName: string
}): React.ReactElement {
  const { handle, parts, selected, idPrefix } = useAnatomy()
  const name = partName(parts, n)
  const isSelected = selected === n
  return (
    <>
      <span
        aria-hidden="true"
        data-anatomy-stem={n}
        className={cn(
          "pointer-events-none absolute left-1/2 h-14 w-px -translate-x-1/2 bg-foreground/30",
          stemClassName,
          isSelected && "w-0.5 bg-foreground"
        )}
      />
      <Popover.Trigger
        handle={handle}
        id={`${idPrefix}-balloon-${n}`}
        tabIndex={-1}
        data-part={n}
        data-side={side === "up" ? "top" : "bottom"}
        aria-label={`${n}, ${name}`}
        title={name}
        className={cn(
          "absolute left-1/2 z-raised flex size-7 -translate-x-1/2 cursor-pointer items-center justify-center rounded-full bg-foreground font-sans font-semibold text-background text-xs tabular-nums",
          side === "up" ? "bottom-[calc(100%+3.625rem)]" : "top-[calc(100%+3.625rem)]",
          focusRing,
          isSelected && "ring-2 ring-foreground ring-offset-2 ring-offset-card"
        )}
      >
        {n}
      </Popover.Trigger>
    </>
  )
}

/** One numbered part of an anatomy drawing, outlined, with its balloon above or below it. */
export function AnatomyPart({
  n,
  side,
  className,
  children,
}: {
  n: number
  side: Side
  className?: string
  children: React.ReactNode
}): React.ReactElement {
  const { selected } = useAnatomy()
  return (
    <span className={cn("relative inline-flex h-5 items-center sm:h-9", className)}>
      {children}
      <span
        aria-hidden="true"
        data-anatomy-outline={n}
        className={cn(
          "pointer-events-none absolute -inset-x-0.5 -inset-y-0.5 rounded-sm border border-foreground/30 sm:-inset-x-1",
          selected === n && "border-2 border-foreground"
        )}
      />
      <Callout
        n={n}
        side={side}
        stemClassName={side === "up" ? "bottom-[calc(100%+2px)]" : "top-[calc(100%+2px)]"}
      />
    </span>
  )
}

/** The part that holds the others: its stem meets the border the drawing already has. */
export function AnatomyContainer({
  n,
  children,
}: {
  n: number
  children: React.ReactNode
}): React.ReactElement {
  const { selected } = useAnatomy()
  return (
    <span
      className={cn(
        "relative inline-flex",
        selected === n &&
          "*:data-anatomy-box:border-foreground *:data-anatomy-box:ring-1 *:data-anatomy-box:ring-foreground"
      )}
    >
      <span className="absolute top-full left-4 size-0">
        <Callout n={n} side="down" stemClassName="top-0 h-[3.625rem]" />
      </span>
      {children}
    </span>
  )
}

type Selection = { id: string; n: number; side: "top" | "bottom"; isOpen: boolean }

export function Anatomy({
  anatomy,
}: {
  anatomy: NonNullable<Specification["anatomy"]>
}): React.ReactElement {
  const { Drawing, parts } = anatomy
  const [handle] = React.useState(() => Popover.createHandle())
  const [selection, setSelection] = React.useState<Selection | null>(null)
  const idPrefix = React.useId()
  const selected = selection?.isOpen ? selection.n : null
  const part = selection === null ? undefined : parts[selection.n - 1]

  return (
    <AnatomyContext value={{ handle, parts, selected, idPrefix }}>
      <div className="flex justify-center overflow-x-auto rounded-xl border bg-card px-6 py-24">
        <Drawing />
      </div>
      <ol className="flex flex-wrap gap-x-5 gap-y-1">
        {parts.map((item, index) => (
          <li key={item.name}>
            <Popover.Trigger
              handle={handle}
              id={`${idPrefix}-row-${index + 1}`}
              data-part={index + 1}
              data-side="bottom"
              className={cn(
                "flex min-h-7 cursor-pointer items-center gap-2 rounded-md px-1.5 text-sm hover:bg-muted",
                selected === index + 1 && "bg-muted",
                focusRing
              )}
            >
              <span className="text-muted-foreground tabular-nums">{index + 1}</span>
              {item.name}
            </Popover.Trigger>
          </li>
        ))}
      </ol>
      <Popover.Root
        handle={handle}
        open={selection?.isOpen ?? false}
        triggerId={selection?.id ?? null}
        onOpenChange={(isOpen, details) => {
          const trigger = details.trigger
          if (isOpen && trigger instanceof HTMLElement) {
            setSelection({
              id: trigger.id,
              n: Number(trigger.dataset.part),
              side: trigger.dataset.side === "top" ? "top" : "bottom",
              isOpen,
            })
          } else {
            setSelection((previous) => (previous === null ? null : { ...previous, isOpen }))
          }
        }}
      >
        <Popover.Portal>
          <Popover.Positioner
            side={selection?.side ?? "bottom"}
            sideOffset={8}
            className="z-popover"
          >
            <Popover.Popup className="min-w-56 rounded-lg border bg-popover p-3 text-popover-foreground text-sm shadow-popover">
              <Popover.Title className="font-semibold">{part?.name}</Popover.Title>
              <dl className="mt-1.5 grid grid-cols-[auto_1fr] gap-x-4 gap-y-0.5">
                {part?.details.map((detail) => (
                  <React.Fragment key={detail.label}>
                    <dt className="text-muted-foreground">{detail.label}</dt>
                    <dd className="font-mono text-[0.8125rem]">{detail.value}</dd>
                  </React.Fragment>
                ))}
              </dl>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    </AnatomyContext>
  )
}
