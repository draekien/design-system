import { Delete02Icon, Loading03Icon, PlusSignIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type { FixtureState } from "@workspace/fixtures/state.ts"
import * as React from "react"
import { Button } from "@/components/button.tsx"
import { RelativeTime } from "@/components/relative-time.tsx"
import {
  TabAddon,
  TabContent,
  TabGroup,
  TabItem,
  TabLabel,
  TabMedia,
  Tabs,
} from "@/components/tabs.tsx"
import { cn } from "@/lib/cn.ts"
import { useIsNarrow } from "../../playground/use-is-narrow.ts"
import { Bar, ErrorMessage, RetryLink } from "../shared/wireframe-parts.tsx"
import {
  changelogNow,
  changes,
  guidelines,
  usedOn,
  type View,
  viewNames,
} from "./tabbed-page.data.ts"

type PageState = Exclude<FixtureState, "error">

const firstView: Readonly<Record<PageState, View>> = {
  loaded: "overview",
  loading: "overview",
  partial: "changelog",
  "no-permission": "usage",
}

const countUnits: Readonly<Partial<Record<View, string>>> = {
  usage: "places",
  changelog: "changes",
}

/** The tabbed page lockup for `state`: the Button component's page, split into views. */
export function TabbedPageLockup({ state }: { state: FixtureState }): React.ReactElement {
  return state === "error" ? <ErrorMessage subject="Button's page" /> : <TabbedPage state={state} />
}

/** One subject's page: its views in a row of tabs, and the first view's examples in a column. */
export function TabbedPage({
  state,
  narrow,
  anchored = false,
}: {
  state: PageState
  /** Draws the examples in a row; follows the page's width when left out. */
  narrow?: boolean
  /** Marks the parts a constellation's connectors end on. */
  anchored?: boolean
}): React.ReactElement {
  const titleId = React.useId()
  const [open, setOpen] = React.useState({ state, view: firstView[state], isRetried: false })
  if (open.state !== state) {
    const isRetried = open.isRetried && state === "loaded"
    setOpen({ state, view: isRetried ? open.view : firstView[state], isRetried })
  }
  const isPageNarrow = useIsNarrow("(width < 40rem)")
  const counts = viewCounts(state)
  const isLoading = state === "loading"
  const isFailed = state === "partial"
  const anchor = (n: number) => (anchored ? n : undefined)
  return (
    <article aria-labelledby={titleId} className="w-full max-w-2xl" data-anchor={anchor(1)}>
      <h2 id={titleId} className="font-semibold text-xl tracking-tight">
        Button
      </h2>
      <p className="mt-1 text-muted-foreground text-sm">Runs one action when it is pressed.</p>
      <Tabs
        key={state}
        value={open.view}
        onValueChange={(view: View) => setOpen({ state, view, isRetried: false })}
        className="mt-4"
      >
        <TabGroup aria-labelledby={titleId} data-anchor={anchor(2)}>
          {(["overview", "guidelines", "usage", "changelog"] as const).map((view) => (
            <TabItem
              key={view}
              value={view}
              data-anchor={view === "overview" ? anchor(3) : undefined}
            >
              <TabLabel>{viewNames[view]}</TabLabel>
              {isLoading && view in countUnits ? (
                <TabAddon aria-hidden="true">
                  <span className="rounded-full bg-muted text-transparent">0</span>
                </TabAddon>
              ) : null}
              {counts[view] === undefined ? null : (
                <TabAddon data-anchor={view === "changelog" ? anchor(4) : undefined}>
                  {counts[view]}
                  <span className="sr-only"> {countUnits[view]}</span>
                </TabAddon>
              )}
            </TabItem>
          ))}
        </TabGroup>
        <TabContent value="overview" aria-busy={isLoading}>
          <Examples isRow={narrow ?? isPageNarrow} isLoading={isLoading} anchor={anchor} />
        </TabContent>
        <TabContent value="guidelines" aria-busy={isLoading}>
          {isLoading ? <ViewLoading lines={guidelines.length} /> : <Lines lines={guidelines} />}
        </TabContent>
        <TabContent value="usage" aria-busy={isLoading}>
          <UsageView state={state} />
        </TabContent>
        <TabContent
          value="changelog"
          ref={open.isRetried && !isFailed ? focusOnMount : undefined}
          aria-busy={isLoading}
        >
          <ChangelogView state={state} onRetry={() => setOpen({ ...open, isRetried: true })} />
        </TabContent>
      </Tabs>
    </article>
  )
}

function focusOnMount(view: HTMLElement | null): void {
  view?.focus()
}

function viewCounts(state: PageState): Readonly<Partial<Record<View, number>>> {
  switch (state) {
    case "loading":
      return {}
    case "partial":
      return { usage: usedOn.length }
    case "no-permission":
      return { changelog: changes.length }
    case "loaded":
      return { usage: usedOn.length, changelog: changes.length }
  }
}

const lineWidths = ["w-64", "w-48", "w-56", "w-40"] as const

function ViewLoading({ lines }: { lines: number }) {
  return (
    <div className="flex flex-col gap-related">
      <span className="sr-only">Loading</span>
      {lineWidths.slice(0, lines).map((width) => (
        <span key={width} className="flex h-5 items-center">
          <Bar className={cn(width, "max-w-full")} />
        </span>
      ))}
    </div>
  )
}

function Lines({ lines }: { lines: ReadonlyArray<string> }) {
  return (
    <ul className="flex list-disc flex-col gap-related ps-4 text-sm">
      {lines.map((line) => (
        <li key={line}>{line}</li>
      ))}
    </ul>
  )
}

const examples = [
  {
    value: "action",
    icon: PlusSignIcon,
    name: "Main action",
    button: <Button>New invoice</Button>,
  },
  {
    value: "loading",
    icon: Loading03Icon,
    name: "Loading state",
    button: (
      <Button color="secondary" loading>
        Saving
      </Button>
    ),
  },
  {
    value: "delete",
    icon: Delete02Icon,
    name: "Destructive action",
    button: <Button color="destructive">Delete invoice</Button>,
  },
] as const

function Examples({
  isRow,
  isLoading,
  anchor,
}: {
  isRow: boolean
  isLoading: boolean
  anchor: (n: number) => number | undefined
}) {
  return (
    <Tabs
      defaultValue="action"
      orientation={isRow ? "horizontal" : "vertical"}
      className={isRow ? "gap-4" : undefined}
    >
      <TabGroup
        aria-label="Examples"
        className={isRow ? undefined : "w-48"}
        data-anchor={anchor(6)}
      >
        {examples.map(({ value, icon, name }) => (
          <TabItem key={value} value={value}>
            <TabMedia>
              <HugeiconsIcon icon={icon} />
            </TabMedia>
            <TabLabel>{name}</TabLabel>
          </TabItem>
        ))}
      </TabGroup>
      {examples.map(({ value, button }) => (
        <TabContent
          key={value}
          value={value}
          data-anchor={value === "action" ? anchor(5) : undefined}
          className="flex min-h-36 items-center justify-center rounded-lg border"
        >
          {isLoading ? (
            <>
              <span className="sr-only">Loading</span>
              <Bar className="h-8 w-28 rounded-sm" />
            </>
          ) : (
            button
          )}
        </TabContent>
      ))}
    </Tabs>
  )
}

function UsageView({ state }: { state: PageState }) {
  switch (state) {
    case "loading":
      return <ViewLoading lines={usedOn.length} />
    case "no-permission":
      return (
        <p className="text-sm">
          Only the Design team can see where Button is used. Ask a Design team admin for access.
        </p>
      )
    case "loaded":
    case "partial":
      return <Lines lines={usedOn} />
  }
}

function ChangelogView({ state, onRetry }: { state: PageState; onRetry: () => void }) {
  switch (state) {
    case "loading":
      return <ViewLoading lines={changes.length} />
    case "partial":
      return (
        <p role="alert" className="flex flex-wrap items-center gap-x-related text-sm">
          The changelog could not load: the request timed out after 10 seconds.
          <RetryLink
            onClick={onRetry}
            className="min-h-hit-min font-medium underline pointer-coarse:min-h-hit-coarse"
          />
        </p>
      )
    case "loaded":
    case "no-permission":
      return (
        <ul className="flex flex-col gap-related text-sm">
          {changes.map(({ id, text, at }) => (
            <li key={id} className="flex flex-wrap justify-between gap-x-section">
              {text}
              <RelativeTime dateTime={at} now={changelogNow} className="text-muted-foreground" />
            </li>
          ))}
        </ul>
      )
  }
}
