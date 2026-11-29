import type * as React from "react"
import {
  List,
  ListRow,
  ListRowFact,
  ListRowId,
  ListRowLink,
  ListRowName,
  ListRowSubject,
} from "@/components/list.tsx"
import { mira } from "./entity-data.ts"
import { EntityTrigger } from "./entity-people.tsx"

export function EntityInRow(): React.ReactElement {
  return (
    <div className="w-full max-w-lg">
      <List aria-label="Records">
        <ListRow value="REC-104">
          <ListRowLink href="#REC-104">
            <ListRowSubject>
              <ListRowId>REC-104</ListRowId>
              <ListRowName>Quarterly access review</ListRowName>
            </ListRowSubject>
            <ListRowFact>
              <EntityTrigger entity={mira} />
            </ListRowFact>
          </ListRowLink>
        </ListRow>
      </List>
    </div>
  )
}
