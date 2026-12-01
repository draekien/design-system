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
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [status, setStatus] = React.useState("")
  const [open, setOpen] = React.useState(false)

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

  return (
    <div className="group/picker flex w-full max-w-sm flex-col gap-related text-sm">
      <label htmlFor={inputId} className="w-fit font-medium">
        Labels
      </label>
      <Combobox.Root
        items={labels}
        multiple
        autoHighlight
        value={value}
        onValueChange={handleValueChange}
        onOpenChange={handleOpenChange}
      >
        <Combobox.InputGroup className="group/field flex min-h-8.5 cursor-text flex-wrap items-center gap-related rounded-lg border border-control-border p-1 has-[input:focus]:outline-2 has-[input:focus]:outline-ring has-[input:focus]:-outline-offset-1 pointer-coarse:gap-y-hit-coarse-gap">
          <Combobox.Chips aria-label={value.length > 0 ? "Labels" : undefined} className="contents">
            {value.map((label) => (
              <Combobox.Chip
                key={label}
                render={<Chip shape="square" className="focus-visible:outline-offset-0" />}
                aria-description="Press Backspace or Delete to remove"
              >
                <ChipName>{label}</ChipName>
                <Combobox.ChipRemove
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
              ref={inputRef}
              id={inputId}
              placeholder="Add label…"
              aria-describedby={hintId}
              className="h-6 min-w-24 flex-1 bg-transparent px-1 text-xs outline-hidden placeholder:text-muted-foreground pointer-coarse:basis-full pointer-coarse:text-base"
            />
          </Combobox.Chips>
        </Combobox.InputGroup>
        <Combobox.Portal>
          <Combobox.Positioner
            anchor={inputRef}
            side="bottom"
            align="start"
            sideOffset={4}
            className="z-popover"
          >
            <Combobox.Popup className="flex w-max min-w-40 max-w-64 flex-col rounded-lg border bg-background p-1 text-sm shadow-popover outline-hidden">
              <Combobox.Status className="sr-only">{popupStatus}</Combobox.Status>
              <Combobox.Empty className="text-muted-foreground empty:hidden">
                <p className="px-2 py-1.5">No label matches what you typed.</p>
              </Combobox.Empty>
              <Combobox.List>
                {(label: string) => (
                  <Combobox.Item
                    key={label}
                    value={label}
                    className="group/item flex min-h-8 cursor-default items-center gap-related rounded-sm px-2 outline-hidden data-highlighted:bg-muted pointer-coarse:min-h-hit-coarse"
                  >
                    <span className="flex size-4 items-center justify-center">
                      <Combobox.ItemIndicator>
                        <HugeiconsIcon icon={Tick02Icon} className="size-4" />
                      </Combobox.ItemIndicator>
                    </span>
                    {label}
                    <Combobox.ItemIndicator className="ml-auto hidden text-muted-foreground text-xs group-data-highlighted/item:inline">
                      Remove
                    </Combobox.ItemIndicator>
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
      <p
        id={hintId}
        className="invisible text-muted-foreground text-xs group-focus-within/picker:visible pointer-coarse:group-focus-within/picker:invisible"
      >
        Backspace removes the last label. Left arrow moves to the labels.
      </p>
      <span role="status" className="sr-only">
        {fieldStatus}
      </span>
    </div>
  )
}
