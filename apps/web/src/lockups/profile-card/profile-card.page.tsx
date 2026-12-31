import type * as React from "react"
import { requireSource } from "../../item-docs/item-docs.ts"
import { LockupPage } from "../../playground/lockup-page.tsx"
import type { PlaygroundSearch } from "../../playground/playground-search.ts"
import { profileCardLockup } from "../lockups.ts"
import { profileCardDocs } from "./profile-card.docs.ts"
import { ProfileCardConstellation } from "./profile-card.drawing.tsx"
import { profileCardRules } from "./profile-card.rules.ts"

const sources = import.meta.glob<string>(["./profile-card.tsx", "./profile-card.canvas.tsx"], {
  query: "?raw",
  import: "default",
  eager: true,
})

const lockupCode = {
  code: requireSource(sources, "./profile-card.tsx"),
  fileName: "profile-card.tsx",
}

const statesCode = {
  code: requireSource(sources, "./profile-card.canvas.tsx"),
  fileName: "profile-card.canvas.tsx",
}

/** The profile card lockup's playground page. */
export function ProfileCardPage({
  search,
  onSearchChange,
}: {
  search: PlaygroundSearch
  onSearchChange: (patch: Partial<PlaygroundSearch>) => void
}): React.ReactElement {
  return (
    <LockupPage
      lockup={profileCardLockup}
      canvas="/canvas/lockups/profile-card"
      search={search}
      lockupCode={lockupCode}
      statesCode={statesCode}
      constellation={<ProfileCardConstellation state={search.state} />}
      docs={profileCardDocs}
      rules={profileCardRules}
      controls={null}
      onSearchChange={onSearchChange}
    />
  )
}
