import { Link } from "@tanstack/react-router"
import { type SampleLabel, sampleRecordLabels } from "@workspace/fixtures/labels.ts"
import { sampleRecords } from "@workspace/fixtures/records.ts"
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
import { cn } from "@/lib/cn.ts"
import { RetryLink } from "../../experiments/wireframe-parts.tsx"
import { textLink } from "../lockup-styles.ts"

const shownLabels = 2

/** The centre parts a constellation connector ends on, by part number. */
export type LabelAnchors = Readonly<{
  fact?: number
  chip?: number
  more?: number
  missing?: number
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

/** The policy records list with each record's labels, in `state`. */
export function LabelList({
  state,
  anchors,
  reasonId,
}: {
  state: Exclude<FixtureState, "error" | "loading">
  anchors?: LabelAnchors
  reasonId?: string
}): React.ReactElement {
  return (
    <List aria-label="Policy records">
      {sampleRecords.map((record, index) => {
        const missing = missingOf(state, record.id)
        return (
          <ListRow key={record.id} value={record.id}>
            <ListRowLink
              href={`#${record.id}`}
              aria-describedby={missing === null ? undefined : reasonId}
            >
              <ListRowSubject className="min-w-list-name-min">
                <ListRowId narrow="hide">{record.id}</ListRowId>
                <ListRowName>{record.title}</ListRowName>
              </ListRowSubject>
              {missing === null ? (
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
              )}
            </ListRowLink>
          </ListRow>
        )
      })}
    </List>
  )
}

function LabelListLoading() {
  return (
    <List aria-label="Policy records" aria-busy>
      {sampleRecords.map((record) => (
        <ListRowLoading key={record.id}>
          <ListRowSubject className="min-w-list-name-min">
            <ListRowId narrow="hide">{record.id}</ListRowId>
            <ListRowName>{record.title}</ListRowName>
          </ListRowSubject>
          <ListRowFact narrow="abbreviate">
            <LabelChips labels={labelsOf(record.id)} />
          </ListRowFact>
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
      <p className="text-pretty text-muted-foreground">
        The request timed out after 10 seconds. Retry, or check your connection and reload the page.
      </p>
      <RetryLink className={textLink} />
    </div>
  )
}

/** The chip lockup: the policy records list in `state`. */
export function LabelListLockup({ state }: { state: FixtureState }): React.ReactElement {
  const reasonId = React.useId()
  switch (state) {
    case "error":
      return <LabelListError />
    case "loading":
      return <LabelListLoading />
    case "loaded":
      return <LabelList state={state} />
    case "partial":
    case "no-permission":
      return (
        <div className="flex flex-col gap-section">
          <LabelList state={state} reasonId={reasonId} />
          <MissingLabelsMessage state={state} id={reasonId} />
        </div>
      )
  }
}
