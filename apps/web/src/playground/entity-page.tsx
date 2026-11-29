import { getRouteApi } from "@tanstack/react-router"
import type * as React from "react"
import { requireSource } from "../components/item-docs.ts"
import { entityLockupDocs } from "../lockups/entity/entity.docs.ts"
import { entityRules } from "../lockups/entity/entity-rules.ts"
import { entityLockup } from "../lockups/lockups.ts"
import { EntityConstellation } from "./entity-canvas.tsx"
import { LockupPage } from "./lockup-page.tsx"
import type { PlaygroundSearch } from "./playground-search.ts"

const route = getRouteApi("/playground/lockups/entity")

const sources = import.meta.glob<string>(
  ["../lockups/entity/entity-lockup.tsx", "./entity-canvas.tsx"],
  { query: "?raw", import: "default", eager: true }
)

const lockupCode = {
  code: requireSource(sources, "../lockups/entity/entity-lockup.tsx"),
  fileName: "entity-lockup.tsx",
}

const statesCode = {
  code: requireSource(sources, "./entity-canvas.tsx"),
  fileName: "entity-canvas.tsx",
}

export function EntityPage({ search }: { search: PlaygroundSearch }): React.ReactElement {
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
      lockup={entityLockup}
      intro={null}
      noun="names"
      canvas="/canvas/lockups/entity"
      search={search}
      lockupCode={lockupCode}
      statesCode={statesCode}
      constellation={<EntityConstellation state={search.state} />}
      constellationDescription="How a name encodes the rules: each part sits with its information rank and connects to where it shows or is revealed."
      docs={entityLockupDocs}
      rules={entityRules}
      controls={null}
      onSearchChange={handleSearchChange}
    />
  )
}
