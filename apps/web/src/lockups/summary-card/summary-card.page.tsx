import type * as React from "react"
import { requireSource } from "../../item-docs/item-docs.ts"
import { LockupPage } from "../../playground/lockup-page.tsx"
import type { PlaygroundSearch } from "../../playground/playground-search.ts"
import { summaryCardLockup } from "../lockups.ts"
import { summaryCardDocs } from "./summary-card.docs.ts"
import { SummaryCardConstellation } from "./summary-card.drawing.tsx"
import { summaryCardRules } from "./summary-card.rules.ts"

const sources = import.meta.glob<string>(["./summary-card.tsx", "./summary-card.canvas.tsx"], {
  query: "?raw",
  import: "default",
  eager: true,
})

const lockupCode = {
  code: requireSource(sources, "./summary-card.tsx"),
  fileName: "summary-card.tsx",
}

const statesCode = {
  code: requireSource(sources, "./summary-card.canvas.tsx"),
  fileName: "summary-card.canvas.tsx",
}

/** The summary card lockup's playground page. */
export function SummaryCardPage({
  search,
  onSearchChange,
}: {
  search: PlaygroundSearch
  onSearchChange: (patch: Partial<PlaygroundSearch>) => void
}): React.ReactElement {
  return (
    <LockupPage
      lockup={summaryCardLockup}
      canvas="/canvas/lockups/summary-card"
      search={search}
      lockupCode={lockupCode}
      statesCode={statesCode}
      constellation={<SummaryCardConstellation state={search.state} />}
      docs={summaryCardDocs}
      rules={summaryCardRules}
      controls={null}
      onSearchChange={onSearchChange}
    />
  )
}
