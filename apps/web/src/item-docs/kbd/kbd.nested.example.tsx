import type * as React from "react"
import { Kbd, KbdGroup } from "@/components/kbd.tsx"

export function KbdNested(): React.ReactElement {
  return (
    <KbdGroup>
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>K</Kbd>
        <Kbd>C</Kbd>
      </KbdGroup>
      <Kbd>Esc</Kbd>
    </KbdGroup>
  )
}
