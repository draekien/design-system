import { getRouteApi } from "@tanstack/react-router"
import type * as React from "react"
import { requireSource } from "../../item-docs/item-docs.ts"
import { LockupPage } from "../../playground/lockup-page.tsx"
import type { PlaygroundSearch } from "../../playground/playground-search.ts"
import { tabbedPageLockup } from "../lockups.ts"
import { TabbedPageConstellation } from "./tabbed-page.canvas.tsx"
import { tabbedPageDocs } from "./tabbed-page.docs.ts"
import { tabbedPageRules } from "./tabbed-page.rules.ts"

const route = getRouteApi("/playground/lockups/tabbed-page")

const sources = import.meta.glob<string>(["./tabbed-page.tsx", "./tabbed-page.canvas.tsx"], {
  query: "?raw",
  import: "default",
  eager: true,
})

const lockupCode = {
  code: requireSource(sources, "./tabbed-page.tsx"),
  fileName: "tabbed-page.tsx",
}

const statesCode = {
  code: requireSource(sources, "./tabbed-page.canvas.tsx"),
  fileName: "tabbed-page.canvas.tsx",
}

export function TabbedPagePage({ search }: { search: PlaygroundSearch }): React.ReactElement {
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
      lockup={tabbedPageLockup}
      canvas="/canvas/lockups/tabbed-page"
      search={search}
      lockupCode={lockupCode}
      statesCode={statesCode}
      constellation={<TabbedPageConstellation state={search.state} />}
      docs={tabbedPageDocs}
      rules={tabbedPageRules}
      controls={null}
      onSearchChange={handleSearchChange}
    />
  )
}
