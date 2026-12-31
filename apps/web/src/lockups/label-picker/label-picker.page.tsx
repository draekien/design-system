import { getRouteApi } from "@tanstack/react-router"
import type * as React from "react"
import { requireSource } from "../../item-docs/item-docs.ts"
import { LockupPage } from "../../playground/lockup-page.tsx"
import type { PlaygroundSearch } from "../../playground/playground-search.ts"
import { labelPickerLockup } from "../lockups.ts"
import { LabelPickerConstellation } from "./label-picker.canvas.tsx"
import { labelPickerDocs } from "./label-picker.docs.ts"
import { labelPickerRules } from "./label-picker.rules.ts"

const route = getRouteApi("/playground/lockups/label-picker")

const sources = import.meta.glob<string>(["./label-picker.tsx", "./label-picker.canvas.tsx"], {
  query: "?raw",
  import: "default",
  eager: true,
})

const lockupCode = {
  code: requireSource(sources, "./label-picker.tsx"),
  fileName: "label-picker.tsx",
}

const statesCode = {
  code: requireSource(sources, "./label-picker.canvas.tsx"),
  fileName: "label-picker.canvas.tsx",
}

export function LabelPickerPage({ search }: { search: PlaygroundSearch }): React.ReactElement {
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
      lockup={labelPickerLockup}
      canvas="/canvas/lockups/label-picker"
      search={search}
      lockupCode={lockupCode}
      statesCode={statesCode}
      constellation={<LabelPickerConstellation state={search.state} />}
      docs={labelPickerDocs}
      rules={labelPickerRules}
      controls={null}
      onSearchChange={handleSearchChange}
    />
  )
}
