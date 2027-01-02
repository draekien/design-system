import type { useRender } from "@base-ui/react/use-render"
import {
  LockIcon,
  MoreVerticalIcon,
  PencilEdit01Icon,
  PinIcon,
  Share08Icon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { fixtureNow, type SampleRecord, sampleRecords } from "@workspace/fixtures/records.ts"
import type { FixtureState } from "@workspace/fixtures/state.ts"
import * as React from "react"
import {
  Card,
  CardAction,
  CardAside,
  CardDescription,
  CardFact,
  CardFacts,
  CardId,
  CardLink,
  CardMedia,
  CardMissing,
  CardName,
  CardSubject,
} from "@/components/card.tsx"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/menu.tsx"
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@/components/preview-card.tsx"
import { RelativeTime } from "@/components/relative-time.tsx"
import { Separator } from "@/components/separator.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"
import { cn } from "@/lib/cn.ts"
import { type ActionResult, ActionResultLine } from "../shared/action-result.tsx"
import { belowTrigger, retryClass } from "../shared/card.styles.ts"
import { worstRecords } from "../shared/card.worst-cases.ts"
import { ConsequenceDialog } from "../shared/consequence-dialog.tsx"
import { ownerEntity, recordStatus } from "../shared/datasets.tsx"
import { Note } from "../shared/note.tsx"
import { Bar, ErrorMessage, RetryLink } from "../shared/wireframe-parts.tsx"

const loadingMedia =
  "-mx-2.75 -mt-2.75 aspect-video w-(--card-media-bleed) max-w-none shrink-0 rounded-t-(--card-media-radius) border-border border-b bg-muted [--card-media-radius:calc(var(--radius-lg)-1px)] [--card-media-bleed:calc(var(--card-media-width)+--spacing(5.5))]"

/** A muted line above or inside the cards that states what is missing and why. */
/** The centre parts of a record card that a constellation connector ends on, by part number. */
type CardAnchors = Readonly<{
  card: number
  subject: number
  id: number
  name: number
  description: number
  facts: number
  fact: number
  owner: number
}>

type FactsState = "loaded" | "partial" | "no-permission"

function OwnerFact({
  record,
  state,
  anchor,
}: {
  record: SampleRecord
  state: FactsState
  anchor: number | undefined
}) {
  switch (state) {
    case "partial":
      return <CardMissing>Owner unavailable</CardMissing>
    case "no-permission":
      return <CardMissing>Owner hidden</CardMissing>
    case "loaded":
      return anchor === undefined ? (
        <PreviewCard>
          <PreviewCardTrigger className="relative z-raised justify-start">
            {ownerEntity(record.owner)}
          </PreviewCardTrigger>
          <PreviewCardContent>
            <CardSubject>
              <CardName>{record.owner}</CardName>
              <CardDescription>Owner · {record.team} team</CardDescription>
            </CardSubject>
          </PreviewCardContent>
        </PreviewCard>
      ) : (
        <span data-anchor={anchor} className="flex min-w-0">
          {ownerEntity(record.owner)}
        </span>
      )
  }
}

const pictureBase = `${
  // biome-ignore lint/suspicious/noUndeclaredEnvVars: Vite derives BASE_URL from base, which turbo hashes through SITE_BASE_PATH
  import.meta.env.BASE_URL
}lockups/record-card/`

const pictures: Readonly<Record<string, string>> = {
  "REC-104": `${pictureBase}rec-104.svg`,
  "REC-103": `${pictureBase}rec-103.svg`,
  "REC-102": `${pictureBase}rec-102.svg`,
  "REC-100004231": `${pictureBase}portrait.svg`,
  "REC-100004230": `${pictureBase}panorama.svg`,
  "REC-100004229": `${pictureBase}rec-102.svg`,
}

const failingPicture = "REC-103"

function RecordMedia({ record, state }: { record: SampleRecord; state: FactsState }) {
  if (state === "no-permission") {
    return <CardMedia kind="missing" reason="Hidden" />
  }
  const src = pictures[record.id]
  if (src === undefined) {
    return <CardMedia kind="missing" reason="No picture" />
  }
  const fails = state === "partial" && record.id === failingPicture
  return <CardMedia kind="picture" src={fails ? `${pictureBase}unreachable.svg` : src} />
}

/** One record at rest: its picture and rank 1 head with the link to its page, three facts in a row and its summary one click away. */
export function RecordCard({
  record,
  state,
  media,
  anchors,
  render,
}: {
  record: SampleRecord
  state: FactsState
  /** Draws the record's picture; pass it only where callers recognise records by their pictures. */
  media: boolean
  anchors?: CardAnchors
  render?: useRender.ComponentProps<"div">["render"]
}): React.ReactElement {
  return (
    <Card render={render} data-anchor={anchors?.card}>
      <CardSubject data-anchor={anchors?.subject}>
        {media ? <RecordMedia record={record} state={state} /> : null}
        <CardId data-anchor={anchors?.id}>{record.id}</CardId>
        <CardName data-anchor={anchors?.name}>
          <CardLink href={`#${record.id}`}>{record.title}</CardLink>
        </CardName>
        <CardDescription data-anchor={anchors?.description} more={record.summary}>
          {record.team}
        </CardDescription>
      </CardSubject>
      <CardFacts data-anchor={anchors?.facts}>
        <CardFact label="Status" data-anchor={anchors?.fact}>
          {recordStatus(record)}
        </CardFact>
        <CardFact label="Owner" narrow="abbreviate">
          <OwnerFact record={record} state={state} anchor={anchors?.owner} />
        </CardFact>
        <CardFact label="Updated" narrow="hide">
          <RelativeTime dateTime={record.updatedIso} now={fixtureNow} />
        </CardFact>
      </CardFacts>
    </Card>
  )
}

/** A record card while it loads: bars in place of the ID, name and facts. */
export function RecordCardLoading({
  media,
  render,
}: {
  media: boolean
  render?: useRender.ComponentProps<"div">["render"]
}): React.ReactElement {
  return (
    <Card render={render} aria-hidden="true">
      {media ? <span className={loadingMedia} /> : null}
      <div className="flex flex-col">
        <span className="flex h-4 items-center">
          <Bar className="w-14" />
        </span>
        <span className="flex h-5 items-center">
          <Bar className="w-40" />
        </span>
        <span className="flex h-4 items-center">
          <Bar className="w-20" />
        </span>
      </div>
      <div className="flex min-h-6 items-center gap-related">
        <Bar className="w-16" />
        <Bar className="w-20" />
        <Bar className="w-12" />
      </div>
      <div className="flex min-h-7 items-center">
        <Bar className="w-16" />
      </div>
    </Card>
  )
}

const gridClass =
  "grid grid-cols-[repeat(auto-fill,minmax(min(18rem,100%),1fr))] items-start gap-related"

/** The records as cards in a grid, or the loading, error or empty line in their place. */
export function Records({
  state,
  records,
  label,
  media,
}: {
  state: FixtureState
  records: ReadonlyArray<SampleRecord>
  label: string
  media: boolean
}) {
  switch (state) {
    case "error":
      return <ErrorMessage subject="The records" />
    case "loading":
      return (
        <ul aria-label={`${label}, loading`} aria-busy="true" className={gridClass}>
          {records.map((record) => (
            <RecordCardLoading key={record.id} media={media} render={<li />} />
          ))}
        </ul>
      )
    case "loaded":
    case "partial":
    case "no-permission":
      if (records.length === 0) {
        return <Note>No records yet. A record shows here once someone creates it.</Note>
      }
      return (
        <div className="flex w-full flex-col gap-related">
          {state === "partial" ? (
            <Note>
              {media && records.some((record) => record.id === failingPicture)
                ? "Owners and one picture could not load."
                : "Owners could not load."}{" "}
              <RetryLink className={retryClass} />
            </Note>
          ) : null}
          {state === "no-permission" ? (
            <Note>
              {media ? "Owners and pictures are hidden" : "Owners are hidden"}: only members of a
              record's team can see them.
            </Note>
          ) : null}
          <ul aria-label={label} className={gridClass}>
            {records.map((record) => (
              <RecordCard
                key={record.id}
                record={record}
                state={state}
                media={media}
                render={<li />}
              />
            ))}
          </ul>
        </div>
      )
  }
}

/** The record card lockup: the sample records in a grid, 8px apart, without pictures, since callers do not recognise these records by their pictures. */
export function RecordCardLockup({ state }: { state: FixtureState }): React.ReactElement {
  return <Records state={state} records={sampleRecords} label="Records" media={false} />
}

const narrowCards = [
  { label: "240px: the owner shows as initials", width: "w-60" },
  { label: "200px: the update time is dropped", width: "w-50" },
] as const

/** The record cards at the widths where the owner abbreviates and the update time is dropped. */
export function NarrowRecordCards({ state }: { state: FactsState }): React.ReactElement {
  const record = sampleRecords[0]
  if (record === undefined) {
    throw new Error("The narrow record cards need a sample record.")
  }
  return (
    <ul aria-label="Narrow cards" className="flex flex-wrap items-start gap-related">
      {narrowCards.map((narrow) => (
        <li key={narrow.width} className={cn("flex flex-col gap-related", narrow.width)}>
          <p className="text-muted-foreground text-xs">{narrow.label}</p>
          <RecordCard record={record} state={state} media />
        </li>
      ))}
    </ul>
  )
}

/** The States view: the narrow widths, worst-case records, an empty run and every aside, in the given state. */
export function RecordCardStates({ state }: { state: FixtureState }): React.ReactElement {
  if (state === "loading" || state === "error") {
    return <RecordCardLockup state={state} />
  }
  return (
    <section className="flex flex-col gap-section">
      <div className="flex flex-col gap-related">
        <h2 className="font-medium text-sm">Worst case</h2>
        <NarrowRecordCards state={state} />
      </div>
      <Records state={state} records={worstRecords} label="Worst-case records" media />
      <Records state={state} records={[]} label="No records" media={false} />
      <AsideSpecimens media={false} />
      <AsideSpecimens media />
    </section>
  )
}

type RecordAction = "Edit" | "Share" | "Pin" | "Duplicate" | "Archive"

type ActionHandlers = { onRun: (action: RecordAction) => void; onDelete: () => void }

function IconAction({
  label,
  icon,
  onClick,
}: {
  label: string
  icon: typeof PinIcon
  onClick: () => void
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <CardAction aria-label={label} onClick={onClick}>
            <HugeiconsIcon icon={icon} size={16} strokeWidth={1.75} aria-hidden="true" />
          </CardAction>
        }
      />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

function MoreActions({
  actions,
  onRun,
  onDelete,
}: ActionHandlers & { actions: ReadonlyArray<RecordAction> }) {
  const [open, setOpen] = React.useState(false)
  return (
    <Menu open={open} onOpenChange={setOpen}>
      <Tooltip disabled={open}>
        <TooltipTrigger
          render={
            <MenuTrigger aria-label="Show actions" render={<CardAction />}>
              <HugeiconsIcon
                icon={MoreVerticalIcon}
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </MenuTrigger>
          }
        />
        <TooltipContent>Show actions</TooltipContent>
      </Tooltip>
      <MenuContent>
        {actions.map((action) => (
          <MenuItem key={action} onClick={() => onRun(action)}>
            {action}
          </MenuItem>
        ))}
        <Separator />
        <MenuItem color="destructive" onClick={onDelete}>
          Delete
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}

function AsideText({ children, detail }: { children: string; detail: string }) {
  return (
    <PreviewCard>
      <PreviewCardTrigger tabIndex={0} className="min-w-0 justify-end">
        <span dir="auto" className="truncate text-muted-foreground text-xs">
          {children}
        </span>
      </PreviewCardTrigger>
      <PreviewCardContent {...belowTrigger}>
        <CardSubject>
          <CardName>{children}</CardName>
          <CardDescription>{detail}</CardDescription>
        </CardSubject>
      </PreviewCardContent>
    </PreviewCard>
  )
}

const asideRecord = firstWorstRecord()

const actionResults: Readonly<Record<RecordAction, ActionResult>> = {
  Edit: { kind: "final", message: `Editing ${asideRecord.id}` },
  Share: { kind: "final", message: `Shared ${asideRecord.id}` },
  Pin: {
    kind: "undoable",
    message: `Pinned ${asideRecord.id}`,
    undone: `Unpinned ${asideRecord.id}`,
  },
  Duplicate: {
    kind: "undoable",
    message: `Duplicated ${asideRecord.id}`,
    undone: `Removed the duplicate of ${asideRecord.id}`,
  },
  Archive: {
    kind: "undoable",
    message: `Archived ${asideRecord.id}`,
    undone: `Restored ${asideRecord.id}`,
  },
}

function firstWorstRecord() {
  const found = worstRecords[0]
  if (found === undefined) {
    throw new Error("The aside specimens need a worst-case record.")
  }
  return found
}

type AsideSpecimenData = {
  label: string
  media: React.ComponentProps<typeof CardMedia>
} & (
  | { kind: "static"; aside: React.ReactElement }
  | { kind: "actionable"; aside: (handlers: ActionHandlers) => React.ReactElement }
)

const asideSpecimens: ReadonlyArray<AsideSpecimenData> = [
  {
    label: "One text action",
    kind: "actionable",
    media: { kind: "picture", src: `${pictureBase}rec-104.svg` },
    aside: ({ onRun }) => (
      <CardAside actions={<CardAction onClick={() => onRun("Edit")}>Edit</CardAction>} />
    ),
  },
  {
    label: "One icon action",
    kind: "actionable",
    media: { kind: "picture", src: `${pictureBase}panorama.svg` },
    aside: ({ onRun }) => (
      <CardAside actions={<IconAction label="Pin" icon={PinIcon} onClick={() => onRun("Pin")} />} />
    ),
  },
  {
    label: "Two actions, then a menu holding the rest",
    kind: "actionable",
    media: { kind: "picture", src: `${pictureBase}portrait.svg` },
    aside: (handlers) => (
      <CardAside
        actions={
          <>
            <IconAction
              label="Edit"
              icon={PencilEdit01Icon}
              onClick={() => handlers.onRun("Edit")}
            />
            <IconAction label="Share" icon={Share08Icon} onClick={() => handlers.onRun("Share")} />
            <MoreActions actions={["Duplicate", "Pin", "Archive"]} {...handlers} />
          </>
        }
      />
    ),
  },
  {
    label: "Long text",
    kind: "static",
    media: { kind: "picture", src: `${pictureBase}rec-102.svg` },
    aside: (
      <CardAside>
        <AsideText detail="Finance approved on 14 Oct; Legal has not reviewed it yet.">
          Awaiting approval from Finance and Legal
        </AsideText>
      </CardAside>
    ),
  },
  {
    label: "Icon",
    kind: "static",
    media: { kind: "missing", reason: "No picture" },
    aside: (
      <CardAside>
        <PreviewCard>
          <PreviewCardTrigger tabIndex={0} className="text-muted-foreground">
            <HugeiconsIcon icon={LockIcon} size={16} strokeWidth={1.75} aria-hidden="true" />
            <span className="sr-only">Restricted</span>
          </PreviewCardTrigger>
          <PreviewCardContent {...belowTrigger}>
            <CardSubject>
              <CardName>Restricted</CardName>
              <CardDescription>Only the Governance team can open it.</CardDescription>
            </CardSubject>
          </PreviewCardContent>
        </PreviewCard>
      </CardAside>
    ),
  },
  {
    label: "Text and a menu",
    kind: "actionable",
    media: { kind: "missing", reason: "Hidden" },
    aside: (handlers) => (
      <CardAside actions={<MoreActions actions={["Edit", "Share"]} {...handlers} />}>
        <AsideText detail="Not shared with anyone yet.">Draft</AsideText>
      </CardAside>
    ),
  },
]

function AsideSpecimen({ specimen, media }: { specimen: AsideSpecimenData; media: boolean }) {
  const [isDeleteOpen, setIsDeleteOpen] = React.useState(false)
  const [result, setResult] = React.useState<ActionResult | null>(null)
  return (
    <li className="flex flex-col gap-related">
      <p className="text-muted-foreground text-xs">{specimen.label}</p>
      <Card>
        <CardSubject>
          {media ? <CardMedia {...specimen.media} /> : null}
          <CardId>{asideRecord.id}</CardId>
          <CardName>
            <CardLink href={`#${asideRecord.id}`}>{asideRecord.title}</CardLink>
          </CardName>
          <CardDescription>{asideRecord.team}</CardDescription>
        </CardSubject>
        {specimen.kind === "actionable"
          ? specimen.aside({
              onRun: (action) => setResult(actionResults[action]),
              onDelete: () => setIsDeleteOpen(true),
            })
          : specimen.aside}
        <CardFacts>
          <CardFact label="Status">{recordStatus(asideRecord)}</CardFact>
        </CardFacts>
      </Card>
      {specimen.kind === "actionable" ? (
        <>
          <ActionResultLine
            result={result}
            onUndo={setResult}
            className="min-h-hit-min text-muted-foreground text-xs"
          />
          <ConsequenceDialog
            open={isDeleteOpen}
            onOpenChange={setIsDeleteOpen}
            title={`Delete ${asideRecord.id}?`}
            consequence="A deleted record cannot be restored."
            action="Delete record"
            onConfirmed={() => setResult({ kind: "final", message: `Deleted ${asideRecord.id}` })}
          />
        </>
      ) : null}
    </li>
  )
}

function AsideSpecimens({ media }: { media: boolean }) {
  return (
    <ul aria-label={media ? "Card aside with media" : "Card aside"} className={gridClass}>
      {asideSpecimens.map((specimen) => (
        <AsideSpecimen key={specimen.label} specimen={specimen} media={media} />
      ))}
    </ul>
  )
}
