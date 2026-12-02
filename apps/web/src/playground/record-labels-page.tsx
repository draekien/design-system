import { getRouteApi } from "@tanstack/react-router"
import type * as React from "react"
import { requireSource } from "../components/item-docs.ts"
import { recordLabelsLockup } from "../lockups/lockups.ts"
import { recordLabelsLockupDocs } from "../lockups/record-labels/record-labels.docs.ts"
import { recordLabelsRules } from "../lockups/record-labels/record-labels-rules.ts"
import { LockupPage } from "./lockup-page.tsx"
import type { PlaygroundSearch } from "./playground-search.ts"
import { RecordLabelsConstellation } from "./record-labels-canvas.tsx"

const route = getRouteApi("/playground/lockups/record-labels")

const sources = import.meta.glob<string>(
  ["../lockups/record-labels/label-list.tsx", "./record-labels-canvas.tsx"],
  {
    query: "?raw",
    import: "default",
    eager: true,
  }
)

const lockupCode = {
  code: requireSource(sources, "../lockups/record-labels/label-list.tsx"),
  fileName: "label-list.tsx",
}

const statesCode = {
  code: requireSource(sources, "./record-labels-canvas.tsx"),
  fileName: "record-labels-canvas.tsx",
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
