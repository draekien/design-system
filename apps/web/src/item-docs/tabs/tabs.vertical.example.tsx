import { Notification03Icon, UserIcon, Wallet01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import * as React from "react"
import { Tabs, TabsCount, TabsList, TabsPanel, TabsTab } from "@/components/tabs.tsx"

const narrow = "(width < 40rem)"

function watchNarrow(onChange: () => void): () => void {
  const query = window.matchMedia(narrow)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}

export function TabsVertical(): React.ReactElement {
  const isNarrow = React.useSyncExternalStore(
    watchNarrow,
    () => window.matchMedia(narrow).matches,
    () => false
  )
  return (
    <Tabs
      defaultValue="profile"
      orientation={isNarrow ? "horizontal" : "vertical"}
      className="w-full max-w-lg"
    >
      <TabsList aria-label="Account settings" className={isNarrow ? undefined : "w-44"}>
        <TabsTab value="profile">
          <HugeiconsIcon icon={UserIcon} data-icon="inline-start" aria-hidden="true" />
          Profile
        </TabsTab>
        <TabsTab value="billing">
          <HugeiconsIcon icon={Wallet01Icon} data-icon="inline-start" aria-hidden="true" />
          Billing
          <TabsCount>2</TabsCount>
        </TabsTab>
        <TabsTab value="alerts">
          <HugeiconsIcon icon={Notification03Icon} data-icon="inline-start" aria-hidden="true" />
          Alerts
          <TabsCount>14</TabsCount>
        </TabsTab>
      </TabsList>
      <TabsPanel value="profile">Your name, picture and time zone.</TabsPanel>
      <TabsPanel value="billing">2 cards, and the address on each invoice.</TabsPanel>
      <TabsPanel value="alerts">14 alerts, sent by email at 9 am.</TabsPanel>
    </Tabs>
  )
}
