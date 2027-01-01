import { Menu } from "@base-ui/react/menu"
import {
  Alert02Icon,
  ArrowUpRight01Icon,
  Calendar03Icon,
  Clock01Icon,
  File02Icon,
  Flag03Icon,
  Folder01Icon,
  SquareLock02Icon,
  Tick02Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  sampleRecordDetails as details,
  type RecordPriority,
  recordPriorities,
} from "@workspace/fixtures/record-details.ts"
import { sampleRecords } from "@workspace/fixtures/records.ts"
import type { FixtureState } from "@workspace/fixtures/state.ts"
import { CardDescription, CardName, CardSubject } from "@workspace/registry/components/card.tsx"
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from "@workspace/registry/components/preview-card.tsx"
import * as React from "react"
import { InlineItem, InlineItemLabel, InlineItemMedia } from "@/components/inline-item.tsx"
import { Popover, PopoverTrigger } from "@/components/popover.tsx"
import { cn } from "@/lib/cn.ts"
import { retryClass } from "../shared/card.styles.ts"
import { EntityChip } from "../shared/entity-people.tsx"
import { PeopleGroup, PeoplePopup } from "../shared/people.tsx"
import { ownerProfile } from "../shared/profile-people.ts"
import { menuItem, menuSurface } from "../shared/table.styles.ts"
import { Bar, ErrorMessage, RetryLink } from "../shared/wireframe-parts.tsx"

const record = detailsRecord()

function detailsRecord() {
  const found = sampleRecords.find((sample) => sample.id === details.recordId)
  if (found === undefined) {
    throw new Error(`No sample record has the id ${details.recordId}.`)
  }
  return found
}

const properties = ["Priority", "Reviewers", "Workspace", "Policy", "Due"] as const

const panelClass =
  "flex w-80 max-w-full flex-col gap-section rounded-lg border bg-card p-3 text-card-foreground"

const listClass =
  "grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-x-related gap-y-run [&_dd]:flex [&_dd]:min-w-0 pointer-coarse:[&_dd]:min-h-hit-coarse [&_dt]:text-muted-foreground [&_dt]:text-xs"

/** The centre parts of the details panel that a constellation connector ends on, by part number. */
export type Anchors = Readonly<{
  media?: number
  stack?: number
  label?: number
  policy?: number
  priority?: number
  reviewers?: number
  workspace?: number
  owner?: number
}>

const AnchorsContext = React.createContext<Anchors | null>(null)

/**
 * Draws the details panel inside it at rest for a constellation: each item opens nothing, and
 * the parts named in `anchors` carry `data-anchor` for the connectors.
 */
export function DrawingAnchors({
  anchors,
  children,
}: {
  anchors: Anchors
  children: React.ReactNode
}): React.ReactElement {
  return <AnchorsContext.Provider value={anchors}>{children}</AnchorsContext.Provider>
}

/** The details panel lockup for `state`: a record's details panel built from inline items. */
export function DetailsLockup({ state }: { state: FixtureState }): React.ReactElement {
  switch (state) {
    case "error":
      return <DetailsError />
    case "loading":
      return <DetailsLoading />
    case "loaded":
    case "partial":
    case "no-permission":
      return <DetailsPanel state={state} />
  }
}

/** Says the details panel could not load. */
export function DetailsError(): React.ReactElement {
  return (
    <div className="w-80 max-w-full">
      <ErrorMessage subject="The record's details" />
    </div>
  )
}

/** The details panel while its facts load: each property's name, then a placeholder item. */
export function DetailsLoading(): React.ReactElement {
  return (
    <article aria-label="Record details, loading" aria-busy="true" className={panelClass}>
      <div className="flex flex-col gap-related">
        <div>
          <div className="flex h-5 items-center">
            <Bar className="w-40" />
          </div>
          <div className="flex h-4 items-center">
            <Bar className="w-14" />
          </div>
        </div>
        <div className="flex min-h-hit-min items-center gap-x-related">
          <Bar className="w-20" />
          <Bar className="w-24" />
        </div>
      </div>
      <dl className={listClass}>
        {properties.map((name) => (
          <React.Fragment key={name}>
            <dt>{name}</dt>
            <dd className="flex min-h-hit-min items-center gap-related">
              <span className="size-4 rounded-full bg-muted" />
              <Bar className="w-20" />
            </dd>
          </React.Fragment>
        ))}
      </dl>
    </article>
  )
}

/** A record's details panel: one inline item per fact, each a trigger, a link or a plain fact. */
export function DetailsPanel({
  state,
}: {
  state: "loaded" | "partial" | "no-permission"
}): React.ReactElement {
  const titleId = React.useId()
  const anchors = React.use(AnchorsContext)
  const canEdit = state !== "no-permission"
  const values: Readonly<Record<(typeof properties)[number], React.ReactNode>> = {
    Priority: <PriorityItem canEdit={canEdit} />,
    Reviewers: state === "partial" ? <ReviewersFailed /> : <ReviewersItem />,
    Workspace: <WorkspaceItem />,
    Policy: <PolicyItem />,
    Due: (
      <InlineItem size="md">
        <DueContent />
      </InlineItem>
    ),
  }
  return (
    <article aria-labelledby={titleId} className={panelClass}>
      <header className="flex flex-col gap-related">
        <div>
          <h2 id={titleId} className="font-medium text-sm">
            {record.title}
          </h2>
          <p className="text-muted-foreground text-xs">{details.recordId}</p>
        </div>
        <RecordMeta />
      </header>
      <dl className={listClass}>
        {properties.map((name) => (
          <React.Fragment key={name}>
            <dt>{name}</dt>
            <dd>{values[name]}</dd>
          </React.Fragment>
        ))}
      </dl>
      {canEdit ? null : (
        <p className="text-muted-foreground text-xs leading-5">
          Only <EntityChip profile={ownerProfile} anchor={anchors?.owner} />, the record's owner,
          can change its priority.
        </p>
      )}
    </article>
  )
}

function RecordMeta() {
  return (
    <p className="flex flex-wrap gap-x-related text-muted-foreground">
      <InlineItem size="sm">
        <InlineItemMedia>
          <HugeiconsIcon icon={UserGroupIcon} />
        </InlineItemMedia>
        <InlineItemLabel>{record.team}</InlineItemLabel>
      </InlineItem>
      <InlineItem size="sm">
        <InlineItemMedia>
          <HugeiconsIcon icon={Clock01Icon} />
        </InlineItemMedia>
        <InlineItemLabel>Updated {record.updated}</InlineItemLabel>
      </InlineItem>
    </p>
  )
}

/** The due date after a calendar icon. */
export function DueContent(): React.ReactElement {
  const anchors = React.use(AnchorsContext)
  return (
    <>
      <InlineItemMedia>
        <HugeiconsIcon icon={Calendar03Icon} />
      </InlineItemMedia>
      <InlineItemLabel data-anchor={anchors?.label}>{details.dueAt}</InlineItemLabel>
    </>
  )
}

/** A document icon, the policy's title, then an icon saying the link opens in a new tab. */
export function PolicyContent(): React.ReactElement {
  return (
    <>
      <InlineItemMedia>
        <HugeiconsIcon icon={File02Icon} />
      </InlineItemMedia>
      <InlineItemLabel>{details.policyTitle}</InlineItemLabel>
      <InlineItemMedia label=", opens in a new tab">
        <HugeiconsIcon icon={ArrowUpRight01Icon} />
      </InlineItemMedia>
    </>
  )
}

function PolicyItem() {
  const anchors = React.use(AnchorsContext)
  return (
    <InlineItem
      size="md"
      data-anchor={anchors?.policy}
      render={<a href={details.policyUrl} target="_blank" rel="noreferrer" />}
    >
      <PolicyContent />
    </InlineItem>
  )
}

/** A flag, then the priority's name. */
export function PriorityContent({ priority }: { priority: RecordPriority }): React.ReactElement {
  const anchors = React.use(AnchorsContext)
  return (
    <>
      <InlineItemMedia data-anchor={anchors?.media}>
        <HugeiconsIcon icon={Flag03Icon} />
      </InlineItemMedia>
      <InlineItemLabel>{priority}</InlineItemLabel>
    </>
  )
}

function PriorityItem({ canEdit }: { canEdit: boolean }) {
  const anchors = React.use(AnchorsContext)
  const [priority, setPriority] = React.useState<RecordPriority>(details.priority)
  const [changed, setChanged] = React.useState(false)

  if (!canEdit || anchors !== null) {
    return (
      <InlineItem size="md" data-anchor={anchors?.priority}>
        <PriorityContent priority={priority} />
      </InlineItem>
    )
  }

  return (
    <span className="flex min-w-0 items-center gap-related">
      <Menu.Root>
        <InlineItem
          size="md"
          render={<Menu.Trigger aria-label={`Change priority, now ${priority}`} />}
        >
          <PriorityContent priority={priority} />
        </InlineItem>
        <Menu.Portal>
          <Menu.Positioner side="bottom" align="start" sideOffset={4} className="z-popover">
            <Menu.Popup className={menuSurface}>
              <Menu.RadioGroup
                value={priority}
                onValueChange={(value) => {
                  const next = recordPriorities.find((option) => option === value)
                  if (next !== undefined) {
                    setPriority(next)
                    setChanged(true)
                  }
                }}
              >
                {recordPriorities.map((option) => (
                  <Menu.RadioItem
                    key={option}
                    value={option}
                    closeOnClick
                    className={cn(menuItem, "gap-related")}
                  >
                    <span className="flex size-4 items-center justify-center">
                      <Menu.RadioItemIndicator>
                        <HugeiconsIcon icon={Tick02Icon} className="size-4" />
                      </Menu.RadioItemIndicator>
                    </span>
                    {option}
                  </Menu.RadioItem>
                ))}
              </Menu.RadioGroup>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
      <span role="status" className="shrink-0 text-muted-foreground text-xs">
        {changed ? `Priority set to ${priority}` : null}
      </span>
    </span>
  )
}

/** The reviewers' avatars, overlapping, then their count. */
export function ReviewersContent(): React.ReactElement {
  const anchors = React.use(AnchorsContext)
  return (
    <>
      <PeopleGroup
        data-anchor={anchors?.stack}
        people={details.reviewers}
        className="*:data-[slot=avatar]:ring-card"
      />
      <InlineItemLabel>{details.reviewers.length} reviewers</InlineItemLabel>
    </>
  )
}

function ReviewersItem() {
  const anchors = React.use(AnchorsContext)
  return (
    <Popover>
      <InlineItem
        size="md"
        data-anchor={anchors?.reviewers}
        render={
          anchors === null ? <PopoverTrigger openOnHover delay={300} closeDelay={0} /> : undefined
        }
      >
        <ReviewersContent />
      </InlineItem>
      <PeoplePopup title="Reviewers" people={details.reviewers} />
    </Popover>
  )
}

function ReviewersFailed() {
  return (
    <span className="flex min-w-0 flex-wrap items-center gap-x-related">
      <InlineItem size="md" className="shrink-0">
        <InlineItemMedia>
          <HugeiconsIcon icon={Alert02Icon} />
        </InlineItemMedia>
        <InlineItemLabel>Could not load</InlineItemLabel>
      </InlineItem>
      <RetryLink className={cn(retryClass, "min-h-hit-min text-sm")} />
    </span>
  )
}

/** The workspace's name, then a lock when only some people may open it. */
export function WorkspaceContent(): React.ReactElement {
  return (
    <>
      <InlineItemMedia>
        <HugeiconsIcon icon={Folder01Icon} />
      </InlineItemMedia>
      <InlineItemLabel>{details.workspace}</InlineItemLabel>
      {details.workspaceRestrictedTo === null ? null : (
        <InlineItemMedia label=", restricted">
          <HugeiconsIcon icon={SquareLock02Icon} />
        </InlineItemMedia>
      )}
    </>
  )
}

/** Who may open the workspace, as its hover card says it. */
export function WorkspaceCard(): React.ReactElement {
  return (
    <CardSubject>
      <CardName>{details.workspace} workspace</CardName>
      <CardDescription>
        {details.workspaceRestrictedTo === null
          ? "Everyone in the organisation can open it."
          : `Restricted: only ${details.workspaceRestrictedTo} can open it.`}
      </CardDescription>
    </CardSubject>
  )
}

function WorkspaceItem() {
  const anchors = React.use(AnchorsContext)
  if (anchors !== null) {
    return (
      <InlineItem size="md" data-anchor={anchors.workspace}>
        <WorkspaceContent />
      </InlineItem>
    )
  }
  return (
    <PreviewCard>
      <InlineItem
        size="md"
        render={<PreviewCardTrigger render={<a href={details.workspaceUrl} />} />}
      >
        <WorkspaceContent />
      </InlineItem>
      <PreviewCardContent>
        <WorkspaceCard />
      </PreviewCardContent>
    </PreviewCard>
  )
}
