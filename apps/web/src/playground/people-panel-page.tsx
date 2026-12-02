import { getRouteApi } from "@tanstack/react-router"
import type * as React from "react"
import { requireSource } from "../components/item-docs.ts"
import { peoplePanelLockup } from "../lockups/lockups.ts"
import { peoplePanelLockupDocs } from "../lockups/people-panel/people-panel.docs.ts"
import { peoplePanelRules } from "../lockups/people-panel/people-panel-rules.ts"
import { LockupPage } from "./lockup-page.tsx"
import { PeoplePanelConstellation } from "./people-panel-canvas.tsx"
import type { PlaygroundSearch } from "./playground-search.ts"

const route = getRouteApi("/playground/lockups/people-panel")

const sources = import.meta.glob<string>(
  ["../lockups/people-panel/people-panel.tsx", "./people-panel-canvas.tsx"],
  {
    query: "?raw",
    import: "default",
    eager: true,
  }
)

const lockupCode = {
  code: requireSource(sources, "../lockups/people-panel/people-panel.tsx"),
  fileName: "people-panel.tsx",
}

const statesCode = {
  code: requireSource(sources, "./people-panel-canvas.tsx"),
  fileName: "people-panel-canvas.tsx",
}

export function PeoplePanelPage({ search }: { search: PlaygroundSearch }): React.ReactElement {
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
      lockup={peoplePanelLockup}
      canvas="/canvas/lockups/people-panel"
      search={search}
      lockupCode={lockupCode}
      statesCode={statesCode}
      constellation={<PeoplePanelConstellation state={search.state} />}
      docs={peoplePanelLockupDocs}
      rules={peoplePanelRules}
      controls={null}
      onSearchChange={handleSearchChange}
    />
  )
}
