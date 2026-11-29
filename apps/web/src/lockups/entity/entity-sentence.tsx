import type * as React from "react"
import { mira, securityTeam } from "./entity-data.ts"
import { EntityChip } from "./entity-people.tsx"

export function EntitySentence(): React.ReactElement {
  return (
    <p className="max-w-sm text-sm">
      Only <EntityChip entity={mira} />, the record's owner, can change its priority. Ask{" "}
      <EntityChip entity={securityTeam} /> for access.
    </p>
  )
}
