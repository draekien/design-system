import { getRouteApi } from "@tanstack/react-router"
import type * as React from "react"
import { requireSource } from "../components/item-docs.ts"
import { labelPickerDocs } from "../lockups/label-picker/label-picker.docs.ts"
import { labelPickerRules } from "../lockups/label-picker/label-picker-rules.ts"
import { labelPickerLockup } from "../lockups/lockups.ts"
import { LabelPickerConstellation } from "./label-picker-canvas.tsx"
import { LockupPage } from "./lockup-page.tsx"
import type { PlaygroundSearch } from "./playground-search.ts"

const route = getRouteApi("/playground/lockups/label-picker")

const sources = import.meta.glob<string>(
  ["../lockups/label-picker/label-picker.tsx", "./label-picker-canvas.tsx"],
  { query: "?raw", import: "default", eager: true }
)

const lockupCode = {
  code: requireSource(sources, "../lockups/label-picker/label-picker.tsx"),
  fileName: "label-picker.tsx",
}

const statesCode = {
  code: requireSource(sources, "./label-picker-canvas.tsx"),
  fileName: "label-picker-canvas.tsx",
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
      intro={null}
      noun="field"
      canvas="/canvas/lockups/label-picker"
      search={search}
      lockupCode={lockupCode}
      statesCode={statesCode}
      constellation={<LabelPickerConstellation state={search.state} />}
      constellationDescription="How the field encodes the rules: each part sits with its information rank and connects to where it shows or is revealed."
      docs={labelPickerDocs}
      rules={labelPickerRules}
      controls={null}
      onSearchChange={handleSearchChange}
    />
  )
}
