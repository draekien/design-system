import { useHydrated } from "@tanstack/react-router"
import { sampleRecords } from "@workspace/fixtures/records.ts"
import { useInView, useReducedMotion } from "motion/react"
import * as React from "react"
import { Button } from "@/components/button.tsx"
import { cn } from "@/lib/cn.ts"
import { AgentActions } from "./agent-actions.tsx"
import { useDarkScope } from "./dark-scope.ts"
import { recordsDataset } from "./lockups/record-list/datasets.tsx"
import { ListLockup } from "./lockups/record-list/list-lockup.tsx"

type ListState = React.ComponentProps<typeof ListLockup>["state"]

const transcript: ReadonlyArray<{ line: string; list: ListState | null }> = [
  { line: "> Read llms.txt, then build a review queue.", list: null },
  { line: "reading llms.txt", list: null },
  { line: "adding draekien/design-system/list", list: "loading" },
  { line: "rule: a loading row keeps its loaded size", list: "loading" },
  { line: "rule: withheld data says who can grant it", list: "no-permission" },
  { line: "rule: ranks 1 and 2 show on every record", list: "loaded" },
]

export function HomeAgent(): React.ReactElement {
  const stage = React.useRef<HTMLDivElement>(null)
  const isInView = useInView(stage, { once: true, amount: 0.4 })
  const prefersReduced = useReducedMotion()
  const hydrated = useHydrated()
  const isReduced = hydrated && prefersReduced === true
  const darkScope = useDarkScope()
  const [played, setPlayed] = React.useState(0)
  const titleId = React.useId()
  const shown = isReduced ? transcript.length : played
  const list = transcript[shown - 1]?.list ?? null

  React.useEffect(() => {
    if (!isInView || isReduced || played >= transcript.length) {
      return
    }
    const timer = window.setTimeout(() => setPlayed(played + 1), played === 0 ? 0 : 1200)
    return () => window.clearTimeout(timer)
  }, [isInView, isReduced, played])

  return (
    <section
      aria-labelledby={titleId}
      {...darkScope}
      className="dark bg-background py-page text-foreground"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-page px-5 sm:px-10 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-section">
          <h2
            id={titleId}
            className="max-w-3xl text-balance font-semibold text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.98] tracking-[-0.035em] [font-stretch:108%]"
          >
            Your agent can read the rules.
          </h2>
          <AgentActions />
        </div>
        <div ref={stage} className="grid gap-section lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <figure className="flex flex-col gap-section">
            <ol className="flex min-h-56 flex-col gap-related font-mono text-sm">
              {transcript.map(({ line }, index) => (
                <li
                  key={line}
                  className={cn(
                    "transition-opacity duration-300 motion-reduce:transition-none",
                    index < shown ? "opacity-100" : "opacity-0",
                    index > 0 && "text-muted-foreground"
                  )}
                >
                  {line}
                </li>
              ))}
            </ol>
            <figcaption className="flex flex-wrap items-center gap-section text-muted-foreground text-xs">
              Illustration: a scripted example, not a recorded agent run.
              {isReduced ? null : (
                <Button variant="inline" onClick={() => setPlayed(0)}>
                  Replay
                </Button>
              )}
            </figcaption>
          </figure>
          <div className="min-h-88 min-w-0">
            {list === null ? null : (
              <ListLockup key={list} dataset={recordsDataset} state={list} items={sampleRecords} />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
