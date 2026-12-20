import { Link } from "@tanstack/react-router"
import { type SampleLabel, sampleRecordLabels } from "@workspace/fixtures/labels.ts"
import { type SampleRecord, sampleRecords } from "@workspace/fixtures/records.ts"
import type { FixtureState } from "@workspace/fixtures/state.ts"
import * as React from "react"
import { CardDescription, CardName, CardSubject } from "@/components/card.tsx"
import { Chip, ChipMore, ChipName } from "@/components/chip.tsx"
import {
  List,
  ListRow,
  ListRowFact,
  ListRowId,
  ListRowLink,
  ListRowLoading,
  ListRowName,
  ListRowSubject,
} from "@/components/list.tsx"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"
import { type ListInstance, useList, useListRow } from "@/hooks/use-list.ts"
import { cn } from "@/lib/cn.ts"
import { RetryLink } from "../../experiments/wireframe-parts.tsx"
import { textLink } from "../lockup-styles.ts"
import { ownerEntity } from "../record-list/datasets.tsx"
import { DisplayOptions } from "./display-options.tsx"
import { defaultShown, type RowProperty } from "./row-properties.ts"

const shownLabels = 2

/** The centre parts a constellation connector ends on, by part number. */
export type LabelAnchors = Readonly<{
  fact?: number
  chip?: number
  more?: number
  missing?: number
  display?: number
  list?: number
}>

function labelsOf(recordId: string): ReadonlyArray<SampleLabel> {
  return sampleRecordLabels[recordId] ?? []
}

function LabelChip({ label, anchor }: { label: SampleLabel; anchor?: number }) {
  return (
    <PreviewCard>
      <PreviewCardTrigger data-anchor={anchor}>
        <Chip>
          <ChipName>{label.name}</ChipName>
        </Chip>
      </PreviewCardTrigger>
      <PreviewCardContent>
        <CardSubject>
          <CardName>{label.name}</CardName>
          <CardDescription>{label.description}</CardDescription>
        </CardSubject>
      </PreviewCardContent>
    </PreviewCard>
  )
}

const labelNoun = { one: "label", other: "labels" } as const

/**
 * A record's labels as chips: the first two, then a `+N` chip whose hover card draws the rest. In a
 * narrow list only the first chip stays, then a `+N` chip for every other label; the first chip's
 * name truncates before the others shrink. `anchors` marks the first chip and the `+N` chip for a
 * constellation.
 */
export function LabelChips({
  labels,
  anchors,
}: {
  labels: ReadonlyArray<SampleLabel>
  anchors?: LabelAnchors
}): React.ReactElement | null {
  const [first, ...others] = labels
  if (first === undefined) {
    return null
  }
  const names = others.map((label) => label.name)
  return (
    <span className="flex min-w-0 items-center gap-related">
      <span className="sr-only">Labels:</span>
      <LabelChip label={first} anchor={anchors?.chip} />
      {others.length > 0 ? (
        <>
          <span data-abbreviation="long" className="flex shrink-0 items-center gap-related">
            {others.slice(0, shownLabels - 1).map((label) => (
              <LabelChip key={label.name} label={label} />
            ))}
            <ChipMore
              values={names.slice(shownLabels - 1)}
              noun={labelNoun}
              data-anchor={anchors?.more}
            />
          </span>
          <span data-abbreviation="short" aria-hidden="true" className="hidden shrink-0">
            <ChipMore values={names} noun={labelNoun} />
          </span>
        </>
      ) : null}
    </span>
  )
}

function missingOf(state: FixtureState, recordId: string): "unavailable" | "hidden" | null {
  if (state === "partial" && recordId === "REC-103") {
    return "unavailable"
  }
  if (state === "no-permission" && recordId === "REC-101") {
    return "hidden"
  }
  return null
}

const firstWithMore = sampleRecords.find((record) => labelsOf(record.id).length > shownLabels)?.id

function RowCells({
  record,
  shown,
  labels,
}: {
  record: SampleRecord
  shown: ReadonlyArray<RowProperty>
  labels: React.ReactNode
}) {
  return (
    <>
      <ListRowSubject className="min-w-list-name-min">
        {shown.includes("id") ? <ListRowId narrow="hide">{record.id}</ListRowId> : null}
        <ListRowName>{record.title}</ListRowName>
      </ListRowSubject>
      {shown.includes("owner") ? (
        <ListRowFact narrow="abbreviate">{ownerEntity(record.owner)}</ListRowFact>
      ) : null}
      {shown.includes("labels") ? labels : null}
    </>
  )
}

/** The policy records list with each record's `shown` properties, in `state`. */
export function LabelList({
  state,
  shown = defaultShown,
  anchors,
  reasonId,
}: {
  state: Exclude<FixtureState, "error" | "loading">
  shown?: ReadonlyArray<RowProperty>
  anchors?: LabelAnchors
  reasonId?: string
}): React.ReactElement {
  const list = useList()
  return (
    <List aria-label="Policy records" {...list.getListProps()}>
      {sampleRecords.map((record, index) => {
        const missing = shown.includes("labels") ? missingOf(state, record.id) : null
        return (
          <PolicyRow
            key={record.id}
            list={list}
            value={record.id}
            href={`#${record.id}`}
            aria-describedby={missing === null ? undefined : reasonId}
          >
            <RowCells
              record={record}
              shown={shown}
              labels={
                missing === null ? (
                  <ListRowFact
                    narrow="abbreviate"
                    data-anchor={index === 0 ? anchors?.fact : undefined}
                  >
                    <LabelChips
                      labels={labelsOf(record.id)}
                      anchors={{
                        chip: index === 0 ? anchors?.chip : undefined,
                        more: record.id === firstWithMore ? anchors?.more : undefined,
                      }}
                    />
                  </ListRowFact>
                ) : (
                  <ListRowFact missing={missing} data-anchor={anchors?.missing} />
                )
              }
            />
          </PolicyRow>
        )
      })}
    </List>
  )
}

function PolicyRow({
  list,
  value,
  children,
  ...linkProps
}: {
  list: ListInstance
  value: string
  href: string
  "aria-describedby": string | undefined
  children: React.ReactNode
}): React.ReactElement {
  const row = useListRow(list, value)
  return (
    <ListRow {...row.rowProps}>
      <ListRowLink {...row.linkProps} {...linkProps}>
        {children}
      </ListRowLink>
    </ListRow>
  )
}

function LabelListLoading({
  shown,
  anchor,
}: {
  shown: ReadonlyArray<RowProperty>
  anchor?: number
}) {
  return (
    <List aria-label="Policy records" aria-busy data-anchor={anchor}>
      {sampleRecords.map((record) => (
        <ListRowLoading key={record.id}>
          <RowCells
            record={record}
            shown={shown}
            labels={
              <ListRowFact narrow="abbreviate">
                <LabelChips labels={labelsOf(record.id)} />
              </ListRowFact>
            }
          />
        </ListRowLoading>
      ))}
    </List>
  )
}

function MissingLabelsMessage({ state, id }: { state: "partial" | "no-permission"; id: string }) {
  if (state === "no-permission") {
    return (
      <p id={id} className="text-muted-foreground text-sm">
        Labels on Incident follow-up are visible to the Compliance viewer role. Ask a workspace
        admin for access.
      </p>
    )
  }
  return (
    <p id={id} className="flex flex-wrap items-center gap-x-3 text-muted-foreground text-sm">
      Labels for Retention policy update could not load: the labels service did not respond.
      <Link
        to="."
        search={(previous) => ({ ...previous, state: "loaded" })}
        className={cn(textLink, "text-foreground")}
      >
        Retry labels
      </Link>
    </p>
  )
}

/** The message that replaces the list when the records fail to load. */
export function LabelListError(): React.ReactElement {
  return (
    <div role="alert" className="flex flex-col items-start gap-related text-sm">
      <p className="font-medium">The policy records could not load.</p>
      <p className="text-pretty text-muted-foreground">The request timed out after 10 seconds.</p>
      <RetryLink className={textLink} />
    </div>
  )
}

/**
 * The chip lockup: the policy records list in `state`, under a Display button whose popover
 * chooses the properties each row shows. `anchors` marks the parts a constellation connects to.
 */
export function LabelListLockup({
  state,
  anchors,
  className,
}: {
  state: FixtureState
  anchors?: LabelAnchors
  className?: string
}): React.ReactElement {
  const [shown, setShown] = React.useState(defaultShown)
  return (
    <div className={cn("flex flex-col gap-related pointer-coarse:gap-hit-outset", className)}>
      <div className="flex justify-end">
        <span data-anchor={anchors?.display} className="inline-flex">
          <DisplayOptions shown={shown} onShownChange={setShown} />
        </span>
      </div>
      {state === "error" ? (
        <LabelListError />
      ) : (
        <LabelListBody state={state} shown={shown} anchors={anchors} />
      )}
    </div>
  )
}

function LabelListBody({
  state,
  shown,
  anchors,
}: {
  state: Exclude<FixtureState, "error">
  shown: ReadonlyArray<RowProperty>
  anchors?: LabelAnchors
}) {
  const reasonId = React.useId()
  switch (state) {
    case "loading":
      return <LabelListLoading shown={shown} anchor={anchors?.list} />
    case "loaded":
      return <LabelList state={state} shown={shown} anchors={anchors} />
    case "partial":
    case "no-permission":
      return (
        <div className="flex flex-col gap-section">
          <LabelList state={state} shown={shown} anchors={anchors} reasonId={reasonId} />
          {shown.includes("labels") ? <MissingLabelsMessage state={state} id={reasonId} /> : null}
        </div>
      )
  }
}
