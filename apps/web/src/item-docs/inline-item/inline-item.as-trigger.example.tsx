import { Flag03Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import * as React from "react"
import { InlineItem, InlineItemLabel, InlineItemMedia } from "@/components/inline-item.tsx"
import {
  Menu,
  MenuContent,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from "@/components/menu.tsx"

const priorities = ["Urgent", "High", "Medium", "Low"] as const

export function InlineItemAsTrigger(): React.ReactElement {
  const [priority, setPriority] = React.useState<(typeof priorities)[number]>("High")
  return (
    <Menu>
      <InlineItem
        size="md"
        render={<MenuTrigger aria-label={`Change priority, now ${priority}`} />}
      >
        <InlineItemMedia>
          <HugeiconsIcon icon={Flag03Icon} />
        </InlineItemMedia>
        <InlineItemLabel>{priority}</InlineItemLabel>
      </InlineItem>
      <MenuContent>
        <MenuRadioGroup
          aria-label="Priority"
          value={priority}
          onValueChange={(value) => {
            const next = priorities.find((option) => option === value)
            if (next !== undefined) {
              setPriority(next)
            }
          }}
        >
          {priorities.map((option) => (
            <MenuRadioItem key={option} value={option} closeOnClick>
              {option}
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  )
}
