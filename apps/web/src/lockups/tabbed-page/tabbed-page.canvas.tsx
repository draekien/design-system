import type { FixtureState } from "@workspace/fixtures/state.ts"
import * as React from "react"
import { Button } from "@/components/button.tsx"
import { TabAddon, TabGroup, TabItem, TabLabel, Tabs } from "@/components/tabs.tsx"
import { cn } from "@/lib/cn.ts"
import { forcedInsetFocus } from "../../item-docs/forced-focus.ts"
import {
  Constellation,
  type ConstellationPart,
  type Drawing,
} from "../../playground/constellation.tsx"
import type { CanvasOptions } from "../../playground/playground-search.ts"
import { StatesSection } from "../../playground/states-section.tsx"
import { clipSpecimen } from "../shared/clip-specimen.tsx"
import { LockupViews } from "../shared/lockup.canvas.tsx"
import { TabbedPage, TabbedPageLockup } from "./tabbed-page.tsx"

/** The tabbed page lockup canvas: the Button component's page, or its States view. */
export function TabbedPageCanvas({ options }: { options: CanvasOptions }): React.ReactElement {
  return (
    <LockupViews
      title="A page split into tabs"
      Lockup={TabbedPageLockup}
      States={StatesView}
      options={options}
    />
  )
}

type Look = Partial<React.ComponentProps<typeof TabItem>>

function TwoTabs({
  orientation,
  open,
  closed,
}: {
  orientation?: "horizontal" | "vertical"
  open?: Look
  closed?: Look
}) {
  return (
    <Tabs defaultValue="overview" orientation={orientation}>
      <TabGroup aria-label="Views">
        <TabItem value="overview" {...open}>
          <TabLabel>Overview</TabLabel>
        </TabItem>
        <TabItem value="changelog" {...closed}>
          <TabLabel>Changelog</TabLabel>
          <TabAddon>4</TabAddon>
        </TabItem>
      </TabGroup>
    </Tabs>
  )
}

const interactionSpecimens = [
  { label: "At rest: a fill and an accent bar mark the open tab", look: {} },
  {
    label: "Hovered: a closed tab takes the open tab's text color on a 4% tint",
    look: { closed: { className: "text-foreground before:opacity-100" } },
  },
  { label: "Focused: the ring is inside the tab", look: { open: { className: forcedInsetFocus } } },
  { label: "Disabled: half opacity", look: { closed: { disabled: true } } },
  { label: "Vertical: the bar is at the left", look: { orientation: "vertical" } },
] as const

const narrowSpecimens = [
  { label: "400px: the examples are in a row", width: "w-100" },
  { label: "240px: both rows scroll sideways and fade", width: "w-60" },
] as const

function Specimen({
  label,
  className,
  children,
}: {
  label: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn("flex max-w-full flex-col items-start gap-related", className)}>
      <p className="text-muted-foreground text-xs">{label}</p>
      {children}
    </div>
  )
}

const stateTitle: Readonly<Record<Exclude<FixtureState, "loaded">, string>> = {
  loading: "Loading",
  partial: "Partial",
  error: "Error",
  "no-permission": "No permission",
}

const stateDescription: Readonly<Record<Exclude<FixtureState, "loaded">, string>> = {
  loading:
    "Every tab shows and opens; a bar stands in for each count and for the open view's content",
  partial: "The changelog failed: its tab has no count, and its view says why, with Retry",
  error: "One message replaces the page and its tabs, with Retry",
  "no-permission":
    "The Usage tab stays, with no count; its view says who can see it and whom to ask",
}

function StatesView({ state }: { state: FixtureState }) {
  if (state !== "loaded") {
    return (
      <StatesSection title={stateTitle[state]}>
        <TabbedPageLockup state={state} />
      </StatesSection>
    )
  }
  return (
    <div className="flex flex-col gap-12">
      <StatesSection title="Interaction states">
        <div className="flex flex-wrap items-start gap-8">
          {interactionSpecimens.map(({ label, look }) => (
            <Specimen key={label} label={label} className="w-72">
              <TwoTabs {...look} />
            </Specimen>
          ))}
        </div>
      </StatesSection>
      <StatesSection title="Narrow widths">
        <div className="flex flex-wrap items-start gap-8">
          {narrowSpecimens.map(({ label, width }) => (
            <Specimen key={label} label={label} className={width}>
              <TabbedPage state="loaded" narrow />
            </Specimen>
          ))}
        </div>
      </StatesSection>
    </div>
  )
}

/** The tabbed page drawn as its constellation: the page at rest with its parts around it. */
export function TabbedPageConstellation({ state }: { state: FixtureState }): React.ReactElement {
  const [stage, setStage] = React.useState<HTMLDivElement | null>(null)
  const drawing = tabbedPageDrawing(state)
  return (
    <Constellation
      key={state}
      label="Tabbed page constellation"
      stage={stage}
      onStageChange={setStage}
      parts={drawing.parts.map(clipSpecimen)}
      groups={drawing.groups}
      centre={drawing.centre}
    />
  )
}

function tabbedPageDrawing(state: FixtureState): Drawing {
  if (state !== "loaded") {
    return {
      parts: [{ n: 1, name: stateTitle[state], depth: 0, note: stateDescription[state] }],
      groups: [],
      centre: (
        <div data-anchor={1} className="w-120 bg-background">
          <TabbedPageLockup state={state} />
        </div>
      ),
    }
  }
  const parts: ReadonlyArray<ConstellationPart> = [
    { n: 1, name: "Page", depth: 0, note: "The subject's name and one line about it" },
    {
      n: 2,
      name: "TabGroup",
      depth: 1,
      note: "The page's views in a row, named by the page's title",
    },
    {
      n: 3,
      name: "TabItem",
      depth: 2,
      note: "One view, named by a noun; the open one has a fill and an accent bar",
      specimen: <TwoTabs />,
    },
    {
      n: 4,
      name: "TabAddon",
      depth: 2,
      note: "How many changes the view lists, 12px after its name",
    },
    {
      n: 5,
      name: "TabContent",
      depth: 1,
      note: "The open view, and the only one on the page",
      specimen: <Button>New invoice</Button>,
    },
    {
      n: 6,
      name: "TabGroup, vertical",
      depth: 2,
      note: "The view's examples in a column, where the page is at least 640px wide",
      specimen: <TwoTabs orientation="vertical" />,
    },
  ]
  return {
    parts,
    groups: [
      {
        title: "Subject",
        rank: 1,
        summary: "What the page is about, and the name of every view",
        reveal: "always",
        links: [
          { part: 1, anchor: 1 },
          { part: 2, anchor: 2 },
          { part: 3, anchor: 3 },
        ],
      },
      {
        title: "Fact",
        rank: 2,
        summary: "How many things a view holds",
        reveal: "always",
        links: [{ part: 4, anchor: 4 }],
      },
      {
        title: "Explain",
        rank: 3,
        summary: "One view's content, with its own tabs where it holds views of its own",
        reveal: "revealed",
        gesture: "Press a tab, or an arrow key",
        links: [
          { part: 5, anchor: 5 },
          { part: 6, anchor: 6 },
        ],
      },
    ],
    centre: (
      <div className="w-120 bg-background">
        <TabbedPage state="loaded" narrow={false} anchored />
      </div>
    ),
  }
}
