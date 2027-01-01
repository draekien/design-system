import { File02Icon, Invoice03Icon, Settings01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { TabMedia } from "@/components/tabs.tsx"

export function InvoiceIcon(): React.ReactElement {
  return (
    <TabMedia>
      <HugeiconsIcon icon={Invoice03Icon} />
    </TabMedia>
  )
}

export function FileIcon(): React.ReactElement {
  return (
    <TabMedia>
      <HugeiconsIcon icon={File02Icon} />
    </TabMedia>
  )
}

export function SettingsIcon(): React.ReactElement {
  return (
    <TabMedia>
      <HugeiconsIcon icon={Settings01Icon} />
    </TabMedia>
  )
}
