import { getRouteApi } from "@tanstack/react-router"
import type * as React from "react"
import { requireSource } from "../components/item-docs.ts"
import { chipLockupDocs } from "../lockups/chip/chip.docs.ts"
import { chipRules } from "../lockups/chip/chip-rules.ts"
import { chipLockup } from "../lockups/lockups.ts"
import { ChipConstellation } from "./chip-canvas.tsx"
import { LockupPage } from "./lockup-page.tsx"
import type { PlaygroundSearch } from "./playground-search.ts"

const route = getRouteApi("/playground/lockups/chip")

const sources = import.meta.glob<string>(["../lockups/chip/label-list.tsx", "./chip-canvas.tsx"], {
  query: "?raw",
  import: "default",
  eager: true,
})

const lockupCode = {
  code: requireSource(sources, "../lockups/chip/label-list.tsx"),
  fileName: "label-list.tsx",
}

const statesCode = {
  code: requireSource(sources, "./chip-canvas.tsx"),
  fileName: "chip-canvas.tsx",
}

export function ChipPage({ search }: { search: PlaygroundSearch }): React.ReactElement {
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
      lockup={chipLockup}
      intro={null}
      noun="list"
      canvas="/canvas/lockups/chip"
      search={search}
      lockupCode={lockupCode}
      statesCode={statesCode}
      constellation={<ChipConstellation state={search.state} />}
      constellationDescription="How the list encodes the rules: each part sits with its information rank and connects to where it shows or is revealed in the row."
      docs={chipLockupDocs}
      rules={chipRules}
      controls={null}
      onSearchChange={handleSearchChange}
    />
  )
}
