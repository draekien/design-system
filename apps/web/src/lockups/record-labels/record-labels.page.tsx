import { getRouteApi } from "@tanstack/react-router"
import type * as React from "react"
import { requireSource } from "../../item-docs/item-docs.ts"
import { LockupPage } from "../../playground/lockup-page.tsx"
import type { PlaygroundSearch } from "../../playground/playground-search.ts"
import { recordLabelsLockup } from "../lockups.ts"
import { RecordLabelsConstellation } from "./record-labels.canvas.tsx"
import { recordLabelsLockupDocs } from "./record-labels.docs.ts"
import { recordLabelsRules } from "./record-labels.rules.ts"

const route = getRouteApi("/playground/lockups/record-labels")

const sources = import.meta.glob<string>(["./record-labels.tsx", "./record-labels.canvas.tsx"], {
  query: "?raw",
  import: "default",
  eager: true,
})

const lockupCode = {
  code: requireSource(sources, "./record-labels.tsx"),
  fileName: "record-labels.tsx",
}

const statesCode = {
  code: requireSource(sources, "./record-labels.canvas.tsx"),
  fileName: "record-labels.canvas.tsx",
}

export function RecordLabelsPage({ search }: { search: PlaygroundSearch }): React.ReactElement {
  const navigate = route.useNavigate()

  function handleSearchChange(patch: Partial<PlaygroundSearch>) {
    void navigate({
      search: (previous) => ({ ...previous, ...patch }),
      replace: true,
      resetScroll: false,
    })
  }

  return (
    <LockupPage
      lockup={recordLabelsLockup}
      canvas="/canvas/lockups/record-labels"
      search={search}
      lockupCode={lockupCode}
      statesCode={statesCode}
      constellation={<RecordLabelsConstellation state={search.state} />}
      docs={recordLabelsLockupDocs}
      rules={recordLabelsRules}
      controls={null}
      onSearchChange={handleSearchChange}
    />
  )
}
