import { Combobox } from "@base-ui/react/combobox"
import { Tick02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import * as React from "react"
import { Chip, ChipAction, ChipName } from "@/components/chip.tsx"

const labels = ["Security", "Audit", "Identity", "Compliance", "Procurement", "Incident"]

export function ChipInput(): React.ReactElement {
  const [value, setValue] = React.useState<Array<string>>(["Security", "Audit"])
  const inputId = React.useId()
  const hintId = React.useId()
  const fieldRef = React.useRef<HTMLDivElement>(null)
  const rowRef = React.useRef<HTMLDivElement>(null)
  const [status, setStatus] = React.useState("")
  const [open, setOpen] = React.useState(false)
  const isRemoving = React.useRef<boolean>(false)
  const isWindowAway = React.useRef<boolean>(false)

  const popupStatus = open ? status : ""
  const fieldStatus = open ? "" : status

  function handleValueChange(next: Array<string>, details: { reason: string }) {
    if (details.reason === "escape-key") {
      return
    }
    const added = next.find((label) => !value.includes(label))
    const removed = value.find((label) => !next.includes(label))
    if (added !== undefined) {
      setStatus(`Added ${added}`)
    } else if (removed !== undefined) {
      setStatus(`Removed ${removed}`)
    }
    setValue(next)
    if (added !== undefined) {
      requestAnimationFrame(followCaret)
    }
  }

  function handleOpenChange(next: boolean, details: Combobox.Root.ChangeEventDetails) {
    if (!next && details.reason === "none" && details.event instanceof KeyboardEvent) {
      details.cancel()
      return
    }
    if (next || details.reason !== "item-press") {
      setStatus("")
    }
    setOpen(next)
  }

  function scrollFieldTo(left: number) {
    if (rowRef.current !== null) {
      rowRef.current.scrollLeft = left
    }
  }

  function scrollFieldToEnd() {
    scrollFieldTo(rowRef.current?.scrollWidth ?? 0)
  }

  function followCaret() {
    if (rowRef.current?.contains(document.activeElement)) {
      scrollFieldToEnd()
    }
  }

  function handleRemovePress() {
    const left = rowRef.current?.scrollLeft ?? 0
    isRemoving.current = true
    queueMicrotask(() => {
      isRemoving.current = false
      scrollFieldTo(left)
    })
  }

  function handleFieldBlur(event: React.FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      scrollFieldTo(0)
    }
  }

  function handleChipFocus(event: React.FocusEvent<HTMLElement>) {
    event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" })
  }

  function handleInputBlur(event: React.FocusEvent<HTMLInputElement>) {
    isWindowAway.current = document.activeElement === event.currentTarget
  }

  function handleChipPress() {
    setOpen(true)
  }

  function handleInputFocus() {
    scrollFieldToEnd()
    const isReturning = isWindowAway.current
    isWindowAway.current = false
    if (!isReturning && !isRemoving.current) {
      setStatus("")
      setOpen(true)
    }
  }

  return (
    <div className="flex w-full min-w-0 max-w-sm flex-col gap-related text-sm">
      <label htmlFor={inputId} className="w-fit font-medium">
        Labels
      </label>
      <Combobox.Root
        items={labels}
        multiple
        autoHighlight
        value={value}
        onValueChange={handleValueChange}
        open={open}
        onOpenChange={handleOpenChange}
      >
        <Combobox.InputGroup
          ref={fieldRef}
          className="group/field flex min-h-8.5 cursor-text rounded-lg border border-control-border has-[input:focus]:outline-2 has-[input:focus]:outline-ring has-[input:focus]:-outline-offset-1 pointer-coarse:min-h-hit-coarse"
        >
          <Combobox.Chips
            aria-label={value.length > 0 ? "Labels" : undefined}
            ref={rowRef}
            onBlur={handleFieldBlur}
            className="flex min-w-0 flex-1 items-center gap-related overflow-x-auto overflow-y-hidden scroll-px-8 p-1 supports-[animation-timeline:scroll()]:scroll-fade-x supports-[animation-timeline:scroll()]:scroll-fade-8 [scrollbar-width:none] pointer-coarse:gap-hit-coarse-gap pointer-coarse:py-2.5"
          >
            {value.map((label) => (
              <Combobox.Chip
                key={label}
                render={
                  <Chip
                    shape="badge"
                    className="shrink-0 focus-visible:outline-offset-0 pointer-coarse:gap-3"
                    onFocus={handleChipFocus}
                  />
                }
                aria-description="Press Backspace or Delete to remove"
              >
                <ChipName onClick={handleChipPress}>{label}</ChipName>
                <Combobox.ChipRemove
                  onClick={handleRemovePress}
                  render={
                    <ChipAction
                      label={`Remove ${label}`}
                      className="invisible group-hover/field:visible group-focus-within/field:visible pointer-coarse:visible"
                    />
                  }
                />
              </Combobox.Chip>
            ))}
            <Combobox.Input
              id={inputId}
              onFocus={handleInputFocus}
              onBlur={handleInputBlur}
              aria-describedby={hintId}
              className="h-6 min-w-16 flex-1 bg-transparent px-1 text-xs outline-hidden pointer-coarse:text-base"
            />
          </Combobox.Chips>
        </Combobox.InputGroup>
        <Combobox.Portal>
          <Combobox.Positioner anchor={fieldRef} align="start" sideOffset={4} className="z-popover">
            <Combobox.Popup className="flex max-h-(--available-height) w-[min(var(--anchor-width),20rem)] flex-col rounded-lg border bg-background p-1 text-sm shadow-popover outline-hidden">
              <Combobox.Status className="sr-only">{popupStatus}</Combobox.Status>
              <Combobox.Empty className="text-muted-foreground empty:hidden">
                <p className="px-2 py-1.5">No label matches what you typed.</p>
              </Combobox.Empty>
              <Combobox.List className="min-h-0 overflow-y-auto">
                {(label: string) => (
                  <Combobox.Item
                    key={label}
                    value={label}
                    className="flex min-h-8 shrink-0 cursor-default items-center gap-related rounded-sm px-2 outline-hidden data-highlighted:bg-muted pointer-coarse:min-h-hit-coarse"
                  >
                    <span className="flex size-4 items-center justify-center">
                      <Combobox.ItemIndicator>
                        <HugeiconsIcon icon={Tick02Icon} className="size-4" />
                      </Combobox.ItemIndicator>
                    </span>
                    {label}
                  </Combobox.Item>
                )}
              </Combobox.List>
              <p
                aria-hidden="true"
                className="-mx-1 mt-1 border-t px-3 pt-2 pb-1 text-muted-foreground text-xs pointer-coarse:hidden"
              >
                Backspace removes the last label. Left arrow moves to the labels.
              </p>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
      <p id={hintId} className="sr-only">
        Backspace removes the last label. Left arrow moves to the labels.
      </p>
      <span role="status" className="sr-only">
        {fieldStatus}
      </span>
    </div>
  )
}
