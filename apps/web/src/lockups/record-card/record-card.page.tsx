import type * as React from "react"
import { requireSource } from "../../item-docs/item-docs.ts"
import { LockupPage } from "../../playground/lockup-page.tsx"
import type { PlaygroundSearch } from "../../playground/playground-search.ts"
import { recordCardLockup } from "../lockups.ts"
import { recordCardDocs } from "./record-card.docs.ts"
import { RecordCardConstellation } from "./record-card.drawing.tsx"
import { recordCardRules } from "./record-card.rules.ts"

const sources = import.meta.glob<string>(["./record-card.tsx", "./record-card.canvas.tsx"], {
  query: "?raw",
  import: "default",
  eager: true,
})

const lockupCode = {
  code: requireSource(sources, "./record-card.tsx"),
  fileName: "record-card.tsx",
}

const statesCode = {
  code: requireSource(sources, "./record-card.canvas.tsx"),
  fileName: "record-card.canvas.tsx",
}

/** The record card lockup's playground page. */
export function RecordCardPage({
  search,
  onSearchChange,
}: {
  search: PlaygroundSearch
  onSearchChange: (patch: Partial<PlaygroundSearch>) => void
}): React.ReactElement {
  return (
    <LockupPage
      lockup={recordCardLockup}
      canvas="/canvas/lockups/record-card"
      search={search}
      lockupCode={lockupCode}
      statesCode={statesCode}
      constellation={<RecordCardConstellation state={search.state} />}
      docs={recordCardDocs}
      rules={recordCardRules}
      controls={null}
      onSearchChange={onSearchChange}
    />
  )
}
