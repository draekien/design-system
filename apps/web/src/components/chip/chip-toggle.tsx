import { Toggle } from "@base-ui/react/toggle"
import { ToggleGroup } from "@base-ui/react/toggle-group"
import { ViewIcon, ViewOffSlashIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import * as React from "react"
import { Chip, ChipMedia, ChipName } from "@/components/chip.tsx"

const properties = [
  { value: "id", name: "ID" },
  { value: "owner", name: "Owner" },
  { value: "labels", name: "Labels" },
] as const

type Property = (typeof properties)[number]["value"]

export function ChipToggle(): React.ReactElement {
  const [shown, setShown] = React.useState<ReadonlyArray<Property>>(["id", "labels"])
  const titleId = React.useId()
  return (
    <div className="flex flex-col gap-related">
      <p id={titleId} className="font-medium text-muted-foreground text-xs">
        Properties
      </p>
      <ToggleGroup
        multiple
        value={shown}
        onValueChange={setShown}
        aria-labelledby={titleId}
        className="flex flex-wrap items-center gap-related pointer-coarse:gap-y-hit-coarse-gap"
      >
        {properties.map(({ value, name }) => (
          <Chip key={value} shape="badge" render={<Toggle value={value} />}>
            <ChipMedia>
              <HugeiconsIcon
                icon={shown.includes(value) ? ViewIcon : ViewOffSlashIcon}
                strokeWidth={1.75}
              />
            </ChipMedia>
            <ChipName>{name}</ChipName>
          </Chip>
        ))}
      </ToggleGroup>
    </div>
  )
}
