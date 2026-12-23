import { Combobox } from "@base-ui/react/combobox"
import { Tick02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { type SampleLabel, sampleLabels } from "@workspace/fixtures/labels.ts"
import { sampleRecords } from "@workspace/fixtures/records.ts"
import type { FixtureState } from "@workspace/fixtures/state.ts"
import * as React from "react"
import { Chip, ChipAction, ChipMore, ChipName } from "@/components/chip.tsx"
import { cn } from "@/lib/cn.ts"
import { RetryLink } from "../../experiments/wireframe-parts.tsx"
import { textLink } from "../lockup-styles.ts"
import {
  fieldEdge,
  fieldRow,
  hintFooter,
  hintText,
  recordId,
  recordLabels,
} from "./label-picker-data.ts"

/** The centre parts a constellation connector ends on, by part number. */
export type LabelPickerAnchors = Readonly<{
  label?: number
  field?: number
  chip?: number
  input?: number
}>

const allLabels: ReadonlyArray<SampleLabel> = Object.values(sampleLabels)

function requireRecord() {
  const found = sampleRecords.find((sample) => sample.id === recordId)
  if (found === undefined) {
    throw new Error(`No sample record ${recordId}.`)
  }
  return found
}

const record = requireRecord()

const popup =
  "flex max-h-(--available-height) w-[min(var(--anchor-width),20rem)] flex-col rounded-lg border bg-background p-1 text-sm shadow-popover outline-hidden"
const item =
  "flex min-h-8 shrink-0 cursor-default items-center gap-related rounded-sm px-2 outline-hidden data-highlighted:bg-muted pointer-coarse:min-h-hit-coarse"

function labelName(label: SampleLabel): string {
  return label.name
}

function isSameLabel(itemValue: SampleLabel, value: SampleLabel): boolean {
  return itemValue.name === value.name
}

function changeOf(
  previous: ReadonlyArray<SampleLabel>,
  next: ReadonlyArray<SampleLabel>
): string | null {
  const added = next.find((label) => !previous.some((old) => isSameLabel(old, label)))
  if (added !== undefined) {
    return `Added ${added.name}`
  }
  const removed = previous.find((label) => !next.some((current) => isSameLabel(current, label)))
  return removed === undefined ? null : `Removed ${removed.name}`
}

/**
 * A record's Labels field: its labels as badge chips in a combobox. Typing filters the labels and
 * picking one adds it; Backspace in the empty input removes the last label. The list opens when
 * the field, its name or a chip is pressed, on typing and on the down arrow, and the chips stay on one row that scrolls sideways. With `readOnly` it
 * draws two chips and a count of the rest.
 */
export function LabelPicker({
  labels: initialLabels,
  readOnly = false,
  addable = true,
  anchors,
}: {
  labels: ReadonlyArray<SampleLabel>
  readOnly?: boolean
  addable?: boolean
  anchors?: LabelPickerAnchors
}): React.ReactElement {
  const [labels, setLabels] = React.useState<ReadonlyArray<SampleLabel>>(initialLabels)
  const [status, setStatus] = React.useState("")
  const [open, setOpen] = React.useState(false)
  const inputId = React.useId()
  const hintId = React.useId()
  const fieldRef = React.useRef<HTMLDivElement>(null)
  const rowRef = React.useRef<HTMLDivElement>(null)
  const lastLeft = React.useRef<number>(0)
  const isRemoving = React.useRef<boolean>(false)
  const headingId = React.useId()

  const popupStatus = open ? status : ""
  const fieldStatus = open ? "" : status

  function handleOpenChange(next: boolean, details: Combobox.Root.ChangeEventDetails) {
    if (!next && details.reason === "none" && details.event instanceof KeyboardEvent) {
      details.cancel()
      return
    }
    if (next || details.reason !== "item-press") {
      setStatus("")
    }
    setOpen(addable && next)
  }

  function handleValueChange(next: Array<SampleLabel>, details: Combobox.Root.ChangeEventDetails) {
    if (details.reason === "escape-key") {
      details.allowPropagation()
      return
    }
    setStatus(changeOf(labels, next) ?? "")
    setLabels(next)
    if (next.length > labels.length) {
      requestAnimationFrame(followCaret)
    }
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
    requestAnimationFrame(() => {
      isRemoving.current = false
      rowRef.current?.scrollTo({ left, behavior: "instant" })
    })
  }

  function handleFieldScroll(event: React.UIEvent<HTMLDivElement>) {
    lastLeft.current = event.currentTarget.scrollLeft
  }

  function handleFieldBlur(event: React.FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      scrollFieldTo(0)
    }
  }

  function handleChipFocus(event: React.FocusEvent<HTMLElement>) {
    event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" })
  }

  function handleOpenPress() {
    setStatus("")
    setOpen(addable)
  }

  function handleChipKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
      handleOpenPress()
    }
  }

  function handleInputFocus() {
    if (isRemoving.current) {
      return
    }
    const from = lastLeft.current
    requestAnimationFrame(() => {
      if (!isRemoving.current && rowRef.current?.contains(document.activeElement)) {
        rowRef.current.scrollTo({ left: from, behavior: "instant" })
        scrollFieldToEnd()
      }
    })
  }

  if (readOnly && labels.length === 0) {
    return (
      <div className="flex flex-col gap-related">
        <span className="text-muted-foreground text-sm">Labels</span>
        <p className="flex h-6 items-center text-muted-foreground text-sm">No labels</p>
      </div>
    )
  }

  if (readOnly) {
    return (
      <div className="flex flex-col gap-related">
        <span id={headingId} className="text-muted-foreground text-sm">
          Labels
        </span>
        <ul aria-labelledby={headingId} className="flex flex-wrap gap-related">
          {labels.slice(0, 2).map((label) => (
            <li key={label.name} className="flex">
              <Chip shape="badge">
                <ChipName>{label.name}</ChipName>
              </Chip>
            </li>
          ))}
          {labels.length > 2 ? (
            <li className="flex">
              <ChipMore
                shape="badge"
                values={labels.slice(2).map(labelName)}
                noun={{ one: "label", other: "labels" }}
              />
            </li>
          ) : null}
        </ul>
      </div>
    )
  }

  return (
    <div className="group/picker flex w-full min-w-0 flex-col gap-related">
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: the label only repeats a pointer press on the input, which has the keys */}
      <label
        htmlFor={inputId}
        data-anchor={anchors?.label}
        className="w-fit text-muted-foreground text-sm"
        onClick={handleOpenPress}
      >
        Labels
      </label>
      <Combobox.Root
        items={allLabels}
        multiple
        autoHighlight
        value={[...labels]}
        onValueChange={handleValueChange}
        open={open}
        onOpenChange={handleOpenChange}
        itemToStringLabel={labelName}
        isItemEqualToValue={isSameLabel}
      >
        <Combobox.InputGroup
          ref={fieldRef}
          data-anchor={anchors?.field}
          className={cn(
            fieldEdge,
            "has-[input:focus]:outline-2 has-[input:focus]:outline-ring has-[input:focus]:-outline-offset-1",
            addable ? "cursor-text" : "cursor-default"
          )}
        >
          <Combobox.Chips
            aria-label={labels.length > 0 ? `Labels on ${record.title}` : undefined}
            ref={rowRef}
            onBlur={handleFieldBlur}
            onScroll={handleFieldScroll}
            className={fieldRow}
          >
            {labels.map((label, index) => (
              <Combobox.Chip
                key={label.name}
                render={
                  <Chip
                    shape="badge"
                    data-anchor={index === 0 ? anchors?.chip : undefined}
                    className="shrink-0 focus-visible:outline-offset-0 pointer-coarse:gap-3"
                    onFocus={handleChipFocus}
                    onKeyDown={handleChipKeyDown}
                  />
                }
                aria-description="Press Backspace or Delete to remove"
              >
                <ChipName onClick={handleOpenPress}>{label.name}</ChipName>
                <Combobox.ChipRemove
                  onClick={handleRemovePress}
                  render={<ChipAction label={`Remove ${label.name}`} />}
                />
              </Combobox.Chip>
            ))}
            <Combobox.Input
              id={inputId}
              data-anchor={anchors?.input}
              readOnly={!addable}
              onFocus={handleInputFocus}
              aria-describedby={hintId}
              className="h-6 min-w-16 flex-1 bg-transparent px-1 text-xs outline-hidden read-only:cursor-default pointer-coarse:text-base"
            />
          </Combobox.Chips>
        </Combobox.InputGroup>
        <Combobox.Portal>
          <Combobox.Positioner anchor={fieldRef} align="start" sideOffset={4} className="z-popover">
            <Combobox.Popup className={popup}>
              <Combobox.Status className="sr-only">{popupStatus}</Combobox.Status>
              <Combobox.Empty className="text-muted-foreground empty:hidden">
                <p className="px-2 py-1.5">No label matches what you typed.</p>
              </Combobox.Empty>
              <Combobox.List className="min-h-0 overflow-y-auto">
                {(label: SampleLabel) => (
                  <Combobox.Item key={label.name} value={label} className={item}>
                    <span className="flex size-4 items-center justify-center">
                      <Combobox.ItemIndicator>
                        <HugeiconsIcon icon={Tick02Icon} className="size-4" />
                      </Combobox.ItemIndicator>
                    </span>
                    {label.name}
                  </Combobox.Item>
                )}
              </Combobox.List>
              <p aria-hidden="true" className={hintFooter}>
                {hintText}
              </p>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
      <p
        id={hintId}
        className={
          addable
            ? "sr-only"
            : "invisible text-muted-foreground text-xs group-focus-within/picker:visible pointer-coarse:group-focus-within/picker:invisible"
        }
      >
        {hintText}
      </p>
      <span role="status" className="sr-only">
        {fieldStatus}
      </span>
    </div>
  )
}

function RecordHead({ children }: { children: React.ReactNode }) {
  const titleId = React.useId()
  return (
    <section aria-labelledby={titleId} className="flex w-full max-w-md flex-col gap-section">
      <div className="flex flex-col gap-related">
        <span className="text-muted-foreground text-xs tabular-nums">{recordId}</span>
        <h2 id={titleId} className="font-semibold text-base">
          {record.title}
        </h2>
      </div>
      {children}
    </section>
  )
}

const loadingWidths = [
  "w-20.5 pointer-coarse:w-22.5",
  "w-16.5 pointer-coarse:w-18.5",
  "w-19.5 pointer-coarse:w-21.5",
] as const

function LabelPickerLoading() {
  return (
    <div aria-busy="true" className="flex flex-col gap-related">
      <span className="text-muted-foreground text-sm">Labels</span>
      <span className={fieldEdge}>
        <span className={fieldRow}>
          {loadingWidths.map((width) => (
            <span key={width} className={cn("h-6 shrink-0 rounded-sm bg-muted", width)} />
          ))}
          <span className="h-6 min-w-16 flex-1" />
        </span>
      </span>
    </div>
  )
}

/** The label picker lockup: Quarterly access review's Labels field in `state`. */
export function LabelPickerLockup({ state }: { state: FixtureState }): React.ReactElement {
  switch (state) {
    case "loading":
      return (
        <RecordHead>
          <LabelPickerLoading />
        </RecordHead>
      )
    case "error":
      return (
        <RecordHead>
          <div role="alert" className="flex flex-col items-start gap-related text-sm">
            <span className="text-muted-foreground">Labels</span>
            <p className="font-medium">Unavailable</p>
            <p className="text-pretty text-muted-foreground">The labels service did not respond.</p>
            <RetryLink className={textLink} />
          </div>
        </RecordHead>
      )
    case "partial":
      return (
        <RecordHead>
          <div className="flex flex-col gap-related">
            <LabelPicker labels={recordLabels} addable={false} />
            <p className="flex flex-wrap items-center gap-x-related text-muted-foreground text-sm">
              The label list could not load, so no label can be added.
              <RetryLink className={textLink} />
            </p>
          </div>
        </RecordHead>
      )
    case "no-permission":
      return (
        <RecordHead>
          <div className="flex flex-col gap-related">
            <LabelPicker labels={recordLabels} readOnly />
            <p className="text-muted-foreground text-sm">
              Only the record's owner and editors can change its labels. Ask the owner for edit
              access.
            </p>
          </div>
        </RecordHead>
      )
    case "loaded":
      return (
        <RecordHead>
          <LabelPicker labels={recordLabels} />
        </RecordHead>
      )
  }
}
