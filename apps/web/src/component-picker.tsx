import { ArrowDown01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { Button, ButtonLabel, ButtonMedia } from "@/components/button.tsx"
import {
  Menu,
  MenuContent,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from "@/components/menu.tsx"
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
    <Menu>
      <MenuTrigger
        aria-label={`Choose a component, now ${value}`}
        render={<Button variant="inline" />}
      >
        <ButtonLabel>{value}</ButtonLabel>
        <ButtonMedia>
          <HugeiconsIcon icon={ArrowDown01Icon} strokeWidth={1.75} aria-hidden="true" />
        </ButtonMedia>
      </MenuTrigger>
      <MenuContent>
        <MenuRadioGroup value={value} onValueChange={onValueChange} aria-label="Components">
          {names.map((name) => (
            <MenuRadioItem key={name} value={name} closeOnClick className="font-mono text-xs">
              {name}
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  )
}
