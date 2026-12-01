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
import { fieldEdge, hintText, recordId, recordLabels } from "./label-picker-data.ts"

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
  "flex w-max min-w-40 max-w-64 flex-col rounded-lg border bg-background p-1 text-sm shadow-popover outline-hidden"
const item =
  "group/item flex min-h-8 cursor-default items-center gap-related rounded-sm px-2 outline-hidden data-highlighted:bg-muted pointer-coarse:min-h-hit-coarse"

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
 * A record's Labels field: its labels as square chips in a combobox. Typing filters the labels and
 * picking one adds it; Backspace in the empty input removes the last label. With `readOnly` it
 * draws the chips alone.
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
  const inputRef = React.useRef<HTMLInputElement>(null)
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

  function handleValueChange(next: Array<SampleLabel>, details: { reason: string }) {
    if (details.reason === "escape-key") {
      return
    }
    setStatus(changeOf(labels, next) ?? "")
    setLabels(next)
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
              <Chip shape="square">
                <ChipName>{label.name}</ChipName>
              </Chip>
            </li>
          ))}
          {labels.length > 2 ? (
            <li className="flex">
              <ChipMore
                shape="square"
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
    <div className="group/picker flex flex-col gap-related">
      <label
        htmlFor={inputId}
        data-anchor={anchors?.label}
        className="w-fit text-muted-foreground text-sm"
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
          data-anchor={anchors?.field}
          className={cn(
            fieldEdge,
            "group/field has-[input:focus]:outline-2 has-[input:focus]:outline-ring has-[input:focus]:-outline-offset-1",
            addable ? "cursor-text" : "cursor-default"
          )}
        >
          <Combobox.Chips
            aria-label={labels.length > 0 ? `Labels on ${record.title}` : undefined}
            className="contents"
          >
            {labels.map((label, index) => (
              <Combobox.Chip
                key={label.name}
                render={
                  <Chip
                    shape="square"
                    data-anchor={index === 0 ? anchors?.chip : undefined}
                    className="focus-visible:outline-offset-0"
                  />
                }
                aria-description="Press Backspace or Delete to remove"
              >
                <ChipName>{label.name}</ChipName>
                <Combobox.ChipRemove
                  render={
                    <ChipAction
                      label={`Remove ${label.name}`}
                      className="invisible group-hover/field:visible group-focus-within/field:visible pointer-coarse:visible"
                    />
                  }
                />
              </Combobox.Chip>
            ))}
            <Combobox.Input
              ref={inputRef}
              id={inputId}
              data-anchor={anchors?.input}
              readOnly={!addable}
              placeholder={addable ? "Add label…" : undefined}
              aria-describedby={hintId}
              className="h-6 min-w-24 flex-1 bg-transparent px-1 text-xs outline-hidden placeholder:text-muted-foreground read-only:cursor-default pointer-coarse:basis-full pointer-coarse:text-base"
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
            <Combobox.Popup className={popup}>
              <Combobox.Status className="sr-only">{popupStatus}</Combobox.Status>
              <Combobox.Empty className="text-muted-foreground empty:hidden">
                <p className="px-2 py-1.5">No label matches what you typed.</p>
              </Combobox.Empty>
              <Combobox.List>
                {(label: SampleLabel) => (
                  <Combobox.Item key={label.name} value={label} className={item}>
                    <span className="flex size-4 items-center justify-center">
                      <Combobox.ItemIndicator>
                        <HugeiconsIcon icon={Tick02Icon} className="size-4" />
                      </Combobox.ItemIndicator>
                    </span>
                    {label.name}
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

const loadingWidths = ["w-20.5", "w-16.5", "w-19.5"] as const

function LabelPickerLoading() {
  return (
    <div aria-busy="true" className="flex flex-col gap-related">
      <span className="text-muted-foreground text-sm">Labels</span>
      <span className={fieldEdge}>
        {loadingWidths.map((width) => (
          <span key={width} className={cn("h-6 rounded-sm bg-muted", width)} />
        ))}
        <span className="h-6 min-w-24 flex-1 pointer-coarse:basis-full" />
      </span>
      <p aria-hidden="true" className="invisible text-xs">
        {hintText}
      </p>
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
            <p className="text-pretty text-muted-foreground">
              The labels could not load: the labels service did not respond. Retry, or reload the
              page.
            </p>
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
