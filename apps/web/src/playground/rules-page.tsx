import { Link } from "@tanstack/react-router"
import { sampleRecords } from "@workspace/fixtures/records.ts"
import {
  List,
  ListRow,
  ListRowFact,
  ListRowId,
  ListRowLink,
  ListRowMedia,
  ListRowName,
  ListRowSubject,
} from "@workspace/registry/components/list.tsx"
import * as React from "react"
import { lockups } from "../lockups/lockups.ts"
import { factProps, recordsDataset } from "../lockups/shared/datasets.tsx"
import {
  encodingRules,
  generalRules,
  rankingRules,
  ranks,
  rulesIntro,
  sourceRules,
} from "./design-rules.ts"
import { PageTitle } from "./page-title.tsx"
import { textLink } from "./playground-styles.ts"

const exampleRecord = sampleRecords[0]

export function RulesPage(): React.ReactElement {
  const rankingId = React.useId()
  const encodingId = React.useId()
  const sourcesId = React.useId()
  const generalId = React.useId()
  const lockupsId = React.useId()

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-page px-5 py-8 sm:px-8 lg:py-10">
      <header>
        <PageTitle>Rules</PageTitle>
        <p className="mt-2 max-w-2xl text-pretty text-muted-foreground leading-relaxed">
          {rulesIntro}
        </p>
      </header>

      <section aria-labelledby={rankingId} className="flex flex-col gap-6">
        <h2 id={rankingId} className="font-semibold text-xl tracking-[-0.02em]">
          How information is ranked
        </h2>

        <RankedRow />

        <ol className="divide-y rounded-xl border bg-card">
          {ranks.map((rank) => (
            <li
              key={rank.rank}
              className="grid gap-x-6 gap-y-2 p-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:p-5"
            >
              <h3 className="flex items-baseline gap-2.5">
                <span className="font-semibold text-2xl text-muted-foreground tabular-nums leading-none">
                  {rank.rank}
                </span>
                <span className="font-semibold">{rank.name}</span>
              </h3>
              <dl className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-sm sm:grid-cols-[7rem_minmax(0,1fr)]">
                <dt className="text-muted-foreground">Holds</dt>
                <dd className="text-pretty">{rank.holds}</dd>
                <dt className="text-muted-foreground">Shows</dt>
                <dd className="text-pretty">{rank.shows}</dd>
                <dt className="text-muted-foreground">Drawn as</dt>
                <dd className="text-pretty">{rank.drawnAs}</dd>
              </dl>
            </li>
          ))}
        </ol>

        <RuleList rules={rankingRules} />
      </section>

      <section aria-labelledby={encodingId} className="flex max-w-2xl flex-col gap-3">
        <h2 id={encodingId} className="font-semibold text-xl tracking-[-0.02em]">
          Encoding a rule
        </h2>
        <RuleList rules={encodingRules} />
      </section>

      <section aria-labelledby={sourcesId} className="flex max-w-2xl flex-col gap-3">
        <h2 id={sourcesId} className="font-semibold text-xl tracking-[-0.02em]">
          Where the rules come from
        </h2>
        <RuleList rules={sourceRules} />
      </section>

      <section aria-labelledby={generalId} className="flex max-w-2xl flex-col gap-3">
        <h2 id={generalId} className="font-semibold text-xl tracking-[-0.02em]">
          Rules for every surface
        </h2>
        <RuleList rules={generalRules} />
      </section>

      <section aria-labelledby={lockupsId} className="flex max-w-2xl flex-col gap-3">
        <h2 id={lockupsId} className="font-semibold text-xl tracking-[-0.02em]">
          Rules for each lockup
        </h2>
        <ul className="flex flex-col gap-1.5 text-sm">
          {lockups.map((lockup) => (
            <li key={lockup.name}>
              <Link to={lockup.page} hash="rules" className={textLink}>
                {lockup.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

function RuleList({ rules }: { rules: ReadonlyArray<string> }) {
  return (
    <ul className="flex max-w-2xl list-disc flex-col gap-2 pl-5 text-pretty leading-relaxed marker:text-muted-foreground">
      {rules.map((rule) => (
        <li key={rule}>{rule}</li>
      ))}
    </ul>
  )
}

function RankedRow() {
  if (exampleRecord === undefined) {
    return null
  }
  const context = { state: "loaded", withCard: true } as const
  const [owner, updated] = recordsDataset.facts

  return (
    <figure className="flex flex-col gap-3 rounded-xl border bg-muted/50 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-size-[16px_16px] p-4 sm:p-6">
      <div className="overflow-hidden rounded-lg border bg-card">
        <List aria-label="Example record, labelled by rank">
          <li
            aria-hidden="true"
            className="col-span-full grid grid-cols-subgrid border-b bg-muted/40 px-2 font-medium text-muted-foreground text-xs"
          >
            <span className="col-[2/6] py-1.5 pl-1">1 Subject</span>
            <span className="col-[6/-1] py-1.5 pl-1">2 Fact</span>
          </li>
          <ListRow>
            <ListRowLink href="#rank-5" onClick={(event) => event.preventDefault()}>
              <ListRowSubject>
                {recordsDataset.media === undefined ? null : (
                  <ListRowMedia>{recordsDataset.media.render(exampleRecord, context)}</ListRowMedia>
                )}
                <ListRowId narrow={recordsDataset.keyNarrow}>
                  {recordsDataset.key(exampleRecord)}
                </ListRowId>
                <ListRowName>{recordsDataset.name(exampleRecord)}</ListRowName>
              </ListRowSubject>
              {[owner, updated].map((fact) =>
                fact === undefined ? null : (
                  <ListRowFact
                    key={fact.part}
                    narrow={fact.narrow}
                    {...factProps(fact, exampleRecord, context)}
                  />
                )
              )}
            </ListRowLink>
          </ListRow>
        </List>
      </div>
      <figcaption className="grid gap-x-6 gap-y-1 text-pretty text-muted-foreground text-sm sm:grid-cols-2">
        <p>
          <span className="font-medium text-foreground">4 Enrich</span> opens in a hover card on the
          owner and on the status dot.
        </p>
        <p>
          <span className="font-medium text-foreground">5 Elsewhere</span> is the record's own page,
          which the row links to and peek previews.
        </p>
      </figcaption>
    </figure>
  )
}
