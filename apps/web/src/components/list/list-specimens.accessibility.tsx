import type * as React from "react"
import { ListRow, ListRowFact } from "@/components/list.tsx"
import { revealed } from "./list-data.specifications.tsx"
import { CopyAction, Frame, Money, Peek, RecordLink, Select } from "./list-parts.specifications.tsx"

const wide = "w-72 max-w-full"

export function InvoiceRow({
  selected,
  className = revealed,
  actionClassName,
}: {
  selected?: boolean
  className?: string
  actionClassName?: string
}): React.ReactElement {
  return (
    <Frame className={wide}>
      <ListRow selected={selected} className={className}>
        <Select checked={selected} />
        <RecordLink name="Harbour Print">
          <ListRowFact>
            <Money value={840} />
          </ListRowFact>
        </RecordLink>
        <Peek />
        <CopyAction className={actionClassName} />
      </ListRow>
    </Frame>
  )
}

export function IdentifiedRow(): React.ReactElement {
  return (
    <Frame className={wide}>
      <ListRow>
        <RecordLink code="INV-2042" name="Northside">
          <ListRowFact missing="unavailable" />
        </RecordLink>
      </ListRow>
    </Frame>
  )
}
