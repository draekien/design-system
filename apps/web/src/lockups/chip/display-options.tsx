import { Popover } from "@base-ui/react/popover"
import { Toggle } from "@base-ui/react/toggle"
import { ToggleGroup } from "@base-ui/react/toggle-group"
import { SlidersHorizontalIcon, ViewIcon, ViewOffSlashIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import * as React from "react"
import { Chip, ChipMedia, ChipName } from "@/components/chip.tsx"
import { cn } from "@/lib/cn.ts"
import { cardSurface } from "../lockup-styles.ts"
import { type RowProperty, rowProperties } from "./row-properties.ts"

/** One property's toggle chip: an eye while rows show it, a struck-through eye while they do not. */
export function DisplayChip({
  value,
  name,
  pressed,
  className,
}: {
  value: RowProperty
  name: string
  pressed: boolean
  className?: string
}): React.ReactElement {
  return (
    <Chip shape="badge" render={<Toggle value={value} pressed={pressed} />} className={className}>
      <ChipMedia>
        <HugeiconsIcon icon={pressed ? ViewIcon : ViewOffSlashIcon} strokeWidth={1.75} />
      </ChipMedia>
      <ChipName>{name}</ChipName>
    </Chip>
  )
}

function DisplayChips({
  shown,
  onShownChange,
  chipClassName,
}: {
  shown: ReadonlyArray<RowProperty>
  onShownChange: (shown: ReadonlyArray<RowProperty>) => void
  chipClassName?: Partial<Record<RowProperty, string>>
}): React.ReactElement {
  const titleId = React.useId()
  return (
    <>
      <p id={titleId} className="font-medium text-muted-foreground text-xs">
        Properties
      </p>
      <ToggleGroup
        multiple
        value={shown}
        onValueChange={onShownChange}
        aria-labelledby={titleId}
        className="flex flex-wrap items-center gap-related pointer-coarse:gap-y-hit-coarse-gap"
      >
        {rowProperties.map(({ value, name }) => (
          <DisplayChip
            key={value}
            value={value}
            name={name}
            pressed={shown.includes(value)}
            className={chipClassName?.[value]}
          />
        ))}
      </ToggleGroup>
    </>
  )
}

const displayPopup = cn(
  cardSurface,
  "flex w-auto flex-col gap-related bg-background text-foreground"
)

/** The Display button and the popover it opens, which chooses the properties each row shows. */
export function DisplayOptions({
  shown,
  onShownChange,
}: {
  shown: ReadonlyArray<RowProperty>
  onShownChange: (shown: ReadonlyArray<RowProperty>) => void
}): React.ReactElement {
  return (
    <Popover.Root>
      <Popover.Trigger className="relative inline-flex h-6 cursor-pointer items-center gap-1 rounded-sm px-2 text-muted-foreground text-xs hover:bg-foreground/7 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-popup-open:bg-foreground/7 data-popup-open:text-foreground after:absolute after:inset-x-0 after:top-1/2 after:h-hit-min after:-translate-y-1/2 pointer-coarse:after:h-hit-coarse [&_svg]:size-3.5">
        <HugeiconsIcon icon={SlidersHorizontalIcon} strokeWidth={1.75} aria-hidden="true" />
        Display
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side="bottom" align="end" sideOffset={4} className="z-popover">
          <Popover.Popup aria-label="Display" className={displayPopup}>
            <DisplayChips shown={shown} onShownChange={onShownChange} />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}

/** The popover drawn open in place, for a specimen; `chipClassName` draws a state on one chip. */
export function DisplaySpecimen({
  shown,
  chipClassName,
}: {
  shown: ReadonlyArray<RowProperty>
  chipClassName?: Partial<Record<RowProperty, string>>
}): React.ReactElement {
  return (
    <div className={displayPopup}>
      <DisplayChips shown={shown} onShownChange={() => undefined} chipClassName={chipClassName} />
    </div>
  )
}
