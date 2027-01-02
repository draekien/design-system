import type * as React from "react"
import { ToggleGroup, ToggleGroupItem } from "@/components/toggle-group.tsx"

const groups = [
  { name: "Separated", layout: "separated", disabled: false },
  { name: "Joined", layout: "joined", disabled: false },
  { name: "Disabled", layout: "separated", disabled: true },
] as const

export function ToggleGroupVertical(): React.ReactElement {
  return (
    <div className="flex flex-wrap items-start gap-section">
      {groups.map(({ name, layout, disabled }) => (
        <div key={name} className="flex flex-col items-start gap-related">
          <span className="text-label text-muted-foreground">{name}</span>
          <ToggleGroup
            multiple
            orientation="vertical"
            layout={layout}
            disabled={disabled}
            aria-label={`Editor settings, ${name.toLowerCase()}`}
            defaultValue={["wrap"]}
          >
            <ToggleGroupItem value="wrap">Wrap lines</ToggleGroupItem>
            <ToggleGroupItem value="spelling">Check spelling</ToggleGroupItem>
            <ToggleGroup aria-label={`Indent width, ${name.toLowerCase()}`} defaultValue={["two"]}>
              <ToggleGroupItem value="two">2 spaces</ToggleGroupItem>
              <ToggleGroupItem value="four">4 spaces</ToggleGroupItem>
            </ToggleGroup>
          </ToggleGroup>
        </div>
      ))}
    </div>
  )
}
