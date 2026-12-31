import type * as React from "react"
import { requireSource } from "../../item-docs/item-docs.ts"
import { LockupPage } from "../../playground/lockup-page.tsx"
import type { PlaygroundSearch } from "../../playground/playground-search.ts"
import { metricCardLockup } from "../lockups.ts"
import { metricCardDocs } from "./metric-card.docs.ts"
import { MetricCardConstellation } from "./metric-card.drawing.tsx"
import { metricCardRules } from "./metric-card.rules.ts"

const sources = import.meta.glob<string>(["./metric-card.tsx", "./metric-card.canvas.tsx"], {
  query: "?raw",
  import: "default",
  eager: true,
})

const lockupCode = {
  code: requireSource(sources, "./metric-card.tsx"),
  fileName: "metric-card.tsx",
}

const statesCode = {
  code: requireSource(sources, "./metric-card.canvas.tsx"),
  fileName: "metric-card.canvas.tsx",
}

/** The metric card lockup's playground page. */
export function MetricCardPage({
  search,
  onSearchChange,
}: {
  search: PlaygroundSearch
  onSearchChange: (patch: Partial<PlaygroundSearch>) => void
}): React.ReactElement {
  return (
    <LockupPage
      lockup={metricCardLockup}
      canvas="/canvas/lockups/metric-card"
      search={search}
      lockupCode={lockupCode}
      statesCode={statesCode}
      constellation={<MetricCardConstellation state={search.state} />}
      docs={metricCardDocs}
      rules={metricCardRules}
      controls={null}
      onSearchChange={onSearchChange}
    />
  )
}
