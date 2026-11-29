import type { FixtureState } from "@workspace/fixtures/state.ts"
import * as React from "react"
import {
  Card,
  CardFact,
  CardFacts,
  CardId,
  CardLink,
  CardMissing,
  CardName,
  CardSubject,
} from "@/components/card.tsx"
import {
  List,
  ListRow,
  ListRowFact,
  ListRowId,
  ListRowLink,
  ListRowName,
  ListRowSubject,
} from "@/components/list.tsx"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/table.tsx"
import { Bar, ErrorMessage, RetryLink } from "../../experiments/wireframe-parts.tsx"
import { retryClass } from "../record-card/card-styles.ts"
import { Note } from "../record-card/record-card.tsx"
import { type EntityPerson, mira, securityTeam } from "./entity-data.ts"
import { EntityChip, EntityLink, EntityTrigger } from "./entity-people.tsx"

type OwnerState = Exclude<FixtureState, "error">

const records = [
  { id: "REC-104", title: "Quarterly access review", owner: mira },
  { id: "REC-101", title: "Incident follow-up", owner: securityTeam },
] as const

/** The part numbers a constellation connector ends on. */
export type EntityAnchors = Readonly<{ link: number; chip: number }>

function EntityLoading() {
  return (
    <span className="flex h-6 items-center gap-related">
      <span className="size-6 shrink-0 rounded-full bg-muted" />
      <Bar className="w-24" />
    </span>
  )
}

const missingLabel = { partial: "Owner unavailable", "no-permission": "Owner hidden" } as const

function OwnerValue({
  state,
  entity,
  children,
}: {
  state: OwnerState
  entity: EntityPerson
  children: React.ReactNode
}) {
  if (state === "loading") {
    return <EntityLoading />
  }
  if (entity !== mira) {
    return children
  }
  if (state === "loaded") {
    return children
  }
  return (
    <span className="inline-flex min-h-6 items-center">
      <CardMissing>{missingLabel[state]}</CardMissing>
    </span>
  )
}

function Surface({ title, children }: { title: string; children: React.ReactNode }) {
  const headingId = React.useId()
  return (
    <section aria-labelledby={headingId} className="flex min-w-0 flex-col gap-related">
      <h2 id={headingId} className="font-medium text-muted-foreground text-xs">
        {title}
      </h2>
      {children}
    </section>
  )
}

function ListSurface({ state }: { state: OwnerState }) {
  return (
    <Surface title="List row">
      <List aria-label="Records" aria-busy={state === "loading"}>
        {records.map((record) => (
          <ListRow key={record.id} value={record.id}>
            <ListRowLink href={`#${record.id}`}>
              <ListRowSubject>
                <ListRowId narrow="hide">{record.id}</ListRowId>
                <ListRowName>{record.title}</ListRowName>
              </ListRowSubject>
              <ListRowFact>
                <OwnerValue state={state} entity={record.owner}>
                  <EntityTrigger entity={record.owner} />
                </OwnerValue>
              </ListRowFact>
            </ListRowLink>
          </ListRow>
        ))}
      </List>
    </Surface>
  )
}

function RecordCardSurface({ state }: { state: OwnerState }) {
  const [record] = records
  return (
    <Surface title="Record card">
      <Card render={<article aria-label={record.title} />}>
        <CardSubject>
          <CardId>{record.id}</CardId>
          <CardName>
            <CardLink href={`#${record.id}`}>{record.title}</CardLink>
          </CardName>
        </CardSubject>
        <CardFacts layout="labelled">
          <CardFact label="Owner">
            <OwnerValue state={state} entity={record.owner}>
              <EntityTrigger entity={record.owner} raised />
            </OwnerValue>
          </CardFact>
        </CardFacts>
      </Card>
    </Surface>
  )
}

function TableSurface({ state }: { state: OwnerState }) {
  return (
    <Surface title="Table">
      <Table aria-busy={state === "loading"}>
        <TableCaption className="sr-only">Records and their owners</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Record</TableHead>
            <TableHead className="w-1/2">Owner</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {records.map((record) => (
            <TableRow key={record.id}>
              <TableHead>{record.title}</TableHead>
              <TableCell>
                <OwnerValue state={state} entity={record.owner}>
                  <EntityLink entity={record.owner} />
                </OwnerValue>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Surface>
  )
}

const linkFact = "*:last:overflow-visible pointer-coarse:h-hit-coarse"

function SummaryCardSurface({ state, anchors }: { state: OwnerState; anchors?: EntityAnchors }) {
  const [record] = records
  return (
    <Surface title="Summary card">
      <Card render={<article aria-label={`${record.title} summary`} />}>
        <CardSubject>
          <CardId>{record.id}</CardId>
          <CardName>{record.title}</CardName>
        </CardSubject>
        <CardFacts layout="labelled">
          <CardFact label="Owner" className={linkFact}>
            <OwnerValue state={state} entity={mira}>
              <EntityLink entity={mira} />
            </OwnerValue>
          </CardFact>
          <CardFact label="Watcher" className={linkFact}>
            <OwnerValue state={state} entity={securityTeam}>
              <EntityLink entity={securityTeam} anchor={anchors?.link} />
            </OwnerValue>
          </CardFact>
        </CardFacts>
      </Card>
    </Surface>
  )
}

function SentenceSurface({ state, anchors }: { state: OwnerState; anchors?: EntityAnchors }) {
  return (
    <Surface title="Sentence">
      <p className="max-w-prose text-sm">
        {state === "loading" ? (
          <>
            Only <Bar className="inline-block w-24 align-middle" />, the record's owner, can change
            its priority.
          </>
        ) : state === "loaded" ? (
          <>
            Only <EntityChip entity={mira} />, the record's owner, can change its priority.
          </>
        ) : (
          "Only the record's owner can change its priority."
        )}{" "}
        Ask{" "}
        {state === "loading" ? (
          <Bar className="inline-block w-20 align-middle" />
        ) : (
          <EntityChip entity={securityTeam} anchor={anchors?.chip} />
        )}{" "}
        for access.
      </p>
    </Surface>
  )
}

function OwnerNote({ state }: { state: FixtureState }) {
  switch (state) {
    case "partial":
      return (
        <Note>
          The owner of Quarterly access review could not load. <RetryLink className={retryClass} />
        </Note>
      )
    case "no-permission":
      return (
        <Note>
          The owner of Quarterly access review is hidden: only the Security team can see it.
        </Note>
      )
    case "loaded":
    case "loading":
    case "error":
      return null
  }
}

const gridClass = "grid grid-cols-[repeat(auto-fill,minmax(min(20rem,100%),1fr))] gap-section"

/** The surfaces that name one person and one team, for the constellation's centre. */
export function EntityCentre({
  state,
  anchors,
}: {
  state: OwnerState
  anchors: EntityAnchors
}): React.ReactElement {
  return (
    <div className="flex flex-col gap-section">
      <SummaryCardSurface state={state} anchors={anchors} />
      <SentenceSurface state={state} anchors={anchors} />
    </div>
  )
}

/** The Entity lockup: Mira Okafor and the Security team named in a list row, a record card, a table, a summary card and a sentence. */
export function EntityLockup({ state }: { state: FixtureState }): React.ReactElement {
  if (state === "error") {
    return <ErrorMessage subject="Quarterly access review's people" />
  }
  return (
    <div className="flex flex-col gap-section">
      <OwnerNote state={state} />
      <div className={gridClass}>
        <ListSurface state={state} />
        <RecordCardSurface state={state} />
        <TableSurface state={state} />
        <SummaryCardSurface state={state} />
        <SentenceSurface state={state} />
      </div>
    </div>
  )
}
