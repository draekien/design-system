import type * as React from "react"
import { Chip, ChipMore, ChipName } from "@/components/chip.tsx"

export function ChipBadge(): React.ReactElement {
  return (
    <span className="flex items-center gap-related">
      <span className="sr-only">Labels:</span>
      <Chip shape="badge">
        <ChipName>Incident</ChipName>
      </Chip>
      <Chip shape="badge">
        <ChipName>Security</ChipName>
      </Chip>
      <ChipMore
        shape="badge"
        values={["Audit", "Compliance"]}
        noun={{ one: "label", other: "labels" }}
      />
    </span>
  )
}
