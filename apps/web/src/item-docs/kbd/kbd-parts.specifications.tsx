import type * as React from "react"
import { Kbd, KbdCommand, KbdGroup, type KbdProps } from "@/components/kbd.tsx"

export function Command(props: Omit<KbdProps, "label" | "children">): React.ReactElement {
  return (
    <Kbd {...props} label="Command">
      <KbdCommand />
    </Kbd>
  )
}

export function CommandK({
  held,
  celebrate = false,
}: {
  held?: "key" | "both" | "shortcut"
  celebrate?: boolean
}): React.ReactElement {
  return (
    <KbdGroup
      data-celebrate={celebrate ? "" : undefined}
      data-pressed={held === "shortcut" ? "" : undefined}
    >
      <Command data-pressed={held === "key" || held === "both" ? "" : undefined} />
      <Kbd data-pressed={held === "both" ? "" : undefined}>K</Kbd>
    </KbdGroup>
  )
}
