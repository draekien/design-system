import { getRouteApi } from "@tanstack/react-router"
import type * as React from "react"
import { requireSource } from "../components/item-docs.ts"
import { detailsPanelLockupDocs } from "../lockups/details-panel/details-panel.docs.ts"
import { detailsPanelRules } from "../lockups/details-panel/details-panel-rules.ts"
import { detailsPanelLockup } from "../lockups/lockups.ts"
import { DetailsPanelConstellation } from "./details-panel-canvas.tsx"
import { LockupPage } from "./lockup-page.tsx"
import type { PlaygroundSearch } from "./playground-search.ts"

const route = getRouteApi("/playground/lockups/details-panel")

const sources = import.meta.glob<string>(
  ["../lockups/details-panel/details-panel.tsx", "./details-panel-canvas.tsx"],
  {
    query: "?raw",
    import: "default",
    eager: true,
  }
)

const lockupCode = {
  code: requireSource(sources, "../lockups/details-panel/details-panel.tsx"),
  fileName: "details-panel.tsx",
}

const statesCode = {
  code: requireSource(sources, "./details-panel-canvas.tsx"),
  fileName: "details-panel-canvas.tsx",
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
