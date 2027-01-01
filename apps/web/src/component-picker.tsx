import { Menu } from "@base-ui/react/menu"
import { ArrowDown01Icon, Tick02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { Button, ButtonLabel, ButtonMedia } from "@/components/button.tsx"
import { cn } from "@/lib/cn.ts"
import { menuItem, menuSurface } from "./lockups/shared/table.styles.ts"
import { componentItems } from "./playground/registry-items.ts"

const names = componentItems.map((item) => item.name).sort((a, b) => a.localeCompare(b))

export function ComponentPicker({
  value,
  onValueChange,
}: {
  value: string
  onValueChange: (value: string) => void
}): React.ReactElement {
  return (
    <Menu.Root>
      <Menu.Trigger
        aria-label={`Choose a component, now ${value}`}
        render={<Button variant="inline" />}
      >
        <ButtonLabel>{value}</ButtonLabel>
        <ButtonMedia>
          <HugeiconsIcon icon={ArrowDown01Icon} strokeWidth={1.75} aria-hidden="true" />
        </ButtonMedia>
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner side="bottom" align="start" sideOffset={4} className="z-popover">
          <Menu.Popup
            className={cn(
              menuSurface,
              "max-h-[min(var(--available-height),20rem)] overflow-y-auto overscroll-contain"
            )}
          >
            <Menu.RadioGroup value={value} onValueChange={onValueChange}>
              {names.map((name) => (
                <Menu.RadioItem
                  key={name}
                  value={name}
                  closeOnClick
                  className={cn(menuItem, "justify-between font-mono text-xs")}
                >
                  {name}
                  <Menu.RadioItemIndicator>
                    <HugeiconsIcon icon={Tick02Icon} className="size-4" aria-hidden="true" />
                  </Menu.RadioItemIndicator>
                </Menu.RadioItem>
              ))}
            </Menu.RadioGroup>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}
