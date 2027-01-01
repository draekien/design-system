import { File02Icon, Invoice03Icon, Settings01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"

export function InvoiceIcon(): React.ReactElement {
  return <HugeiconsIcon icon={Invoice03Icon} data-icon="inline-start" aria-hidden="true" />
}

export function FileIcon(): React.ReactElement {
  return <HugeiconsIcon icon={File02Icon} data-icon="inline-start" aria-hidden="true" />
}

export function SettingsIcon(): React.ReactElement {
  return <HugeiconsIcon icon={Settings01Icon} aria-hidden="true" />
}
