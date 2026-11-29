import type * as React from "react"
import { Chip, ChipMore, ChipName } from "@/components/chip.tsx"

export function ChipSquare(): React.ReactElement {
  return (
    <span className="flex items-center gap-related">
      <span className="sr-only">Labels:</span>
      <Chip shape="square">
        <ChipName>Incident</ChipName>
      </Chip>
      <Chip shape="square">
        <ChipName>Security</ChipName>
      </Chip>
      <ChipMore
        shape="square"
        values={["Audit", "Compliance"]}
        noun={{ one: "label", other: "labels" }}
      />
    </span>
  )
}
