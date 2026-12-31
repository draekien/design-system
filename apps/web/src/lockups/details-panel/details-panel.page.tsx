import { getRouteApi } from "@tanstack/react-router"
import type * as React from "react"
import { requireSource } from "../../item-docs/item-docs.ts"
import { LockupPage } from "../../playground/lockup-page.tsx"
import type { PlaygroundSearch } from "../../playground/playground-search.ts"
import { detailsPanelLockup } from "../lockups.ts"
import { DetailsPanelConstellation } from "./details-panel.canvas.tsx"
import { detailsPanelLockupDocs } from "./details-panel.docs.ts"
import { detailsPanelRules } from "./details-panel.rules.ts"

const route = getRouteApi("/playground/lockups/details-panel")

const sources = import.meta.glob<string>(["./details-panel.tsx", "./details-panel.canvas.tsx"], {
  query: "?raw",
  import: "default",
  eager: true,
})

const lockupCode = {
  code: requireSource(sources, "./details-panel.tsx"),
  fileName: "details-panel.tsx",
}

const statesCode = {
  code: requireSource(sources, "./details-panel.canvas.tsx"),
  fileName: "details-panel.canvas.tsx",
}

export function DetailsPanelPage({ search }: { search: PlaygroundSearch }): React.ReactElement {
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
      lockup={detailsPanelLockup}
      canvas="/canvas/lockups/details-panel"
      search={search}
      lockupCode={lockupCode}
      statesCode={statesCode}
      constellation={<DetailsPanelConstellation state={search.state} />}
      docs={detailsPanelLockupDocs}
      rules={detailsPanelRules}
      controls={null}
      onSearchChange={handleSearchChange}
    />
  )
}
