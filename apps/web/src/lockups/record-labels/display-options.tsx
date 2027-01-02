import { SlidersHorizontalIcon, ViewIcon, ViewOffSlashIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import * as React from "react"
import { Button, ButtonLabel, ButtonMedia } from "@/components/button.tsx"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/popover.tsx"
import {
  ToggleGroup,
  ToggleGroupItem,
  ToggleGroupItemLabel,
  ToggleGroupItemMedia,
} from "@/components/toggle-group.tsx"
import { cn } from "@/lib/cn.ts"
import { cardSurface } from "../shared/lockup.styles.ts"
import { type RowProperty, rowProperties } from "./row-properties.ts"

/** One property's toggle: an eye while rows show it, a struck-through eye while they do not. */
function DisplayItem({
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
    <ToggleGroupItem value={value} className={className}>
      <ToggleGroupItemMedia>
        <HugeiconsIcon icon={pressed ? ViewIcon : ViewOffSlashIcon} strokeWidth={1.75} />
      </ToggleGroupItemMedia>
      <ToggleGroupItemLabel>{name}</ToggleGroupItemLabel>
    </ToggleGroupItem>
  )
}

function DisplayItems({
  shown,
  onShownChange,
  itemClassName,
}: {
  shown: ReadonlyArray<RowProperty>
  onShownChange: (shown: ReadonlyArray<RowProperty>) => void
  itemClassName?: Partial<Record<RowProperty, string>>
}): React.ReactElement {
  const titleId = React.useId()
  return (
    <>
      <p id={titleId} className="font-medium text-muted-foreground text-xs">
        Properties
      </p>
      <ToggleGroup<RowProperty>
        multiple
        size="sm"
        value={shown}
        onValueChange={onShownChange}
        aria-labelledby={titleId}
      >
        {rowProperties.map(({ value, name }) => (
          <DisplayItem
            key={value}
            value={value}
            name={name}
            pressed={shown.includes(value)}
            className={itemClassName?.[value]}
          />
        ))}
      </ToggleGroup>
    </>
  )
}

/** One property's toggle on its own, on, for the constellation. */
export function DisplayItemSpecimen({
  value,
  name,
}: {
  value: RowProperty
  name: string
}): React.ReactElement {
  return (
    <ToggleGroup size="sm" aria-label="Properties" value={[value]}>
      <DisplayItem value={value} name={name} pressed />
    </ToggleGroup>
  )
}

const displaySpecimen = cn(cardSurface, "flex w-auto flex-col gap-related")

/** The Display button and the popover it opens, which chooses the properties each row shows. */
export function DisplayOptions({
  shown,
  onShownChange,
}: {
  shown: ReadonlyArray<RowProperty>
  onShownChange: (shown: ReadonlyArray<RowProperty>) => void
}): React.ReactElement {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="ghost" size="sm" />}>
        <ButtonMedia>
          <HugeiconsIcon icon={SlidersHorizontalIcon} strokeWidth={1.75} aria-hidden="true" />
        </ButtonMedia>
        <ButtonLabel>Display</ButtonLabel>
      </PopoverTrigger>
      <PopoverContent align="end" aria-label="Display" className="w-auto">
        <DisplayItems shown={shown} onShownChange={onShownChange} />
      </PopoverContent>
    </Popover>
  )
}

/** The popover drawn open in place, for a specimen; `itemClassName` draws a state on one toggle. */
export function DisplaySpecimen({
  shown,
  itemClassName,
}: {
  shown: ReadonlyArray<RowProperty>
  itemClassName?: Partial<Record<RowProperty, string>>
}): React.ReactElement {
  return (
    <div className={displaySpecimen}>
      <DisplayItems shown={shown} onShownChange={() => undefined} itemClassName={itemClassName} />
    </div>
  )
}
