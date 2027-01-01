import { Notification03Icon, UserIcon, Wallet01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import * as React from "react"
import {
  TabAddon,
  TabContent,
  TabGroup,
  TabItem,
  TabLabel,
  TabMedia,
  Tabs,
} from "@/components/tabs.tsx"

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
      <TabGroup aria-label="Account settings" className={isNarrow ? undefined : "w-44"}>
        <TabItem value="profile">
          <TabMedia>
            <HugeiconsIcon icon={UserIcon} />
          </TabMedia>
          <TabLabel>Profile</TabLabel>
        </TabItem>
        <TabItem value="billing">
          <TabMedia>
            <HugeiconsIcon icon={Wallet01Icon} />
          </TabMedia>
          <TabLabel>Billing</TabLabel>
          <TabAddon>2</TabAddon>
        </TabItem>
        <TabItem value="alerts">
          <TabMedia>
            <HugeiconsIcon icon={Notification03Icon} />
          </TabMedia>
          <TabLabel>Alerts</TabLabel>
          <TabAddon>14</TabAddon>
        </TabItem>
      </TabGroup>
      <TabContent value="profile">Your name, picture and time zone.</TabContent>
      <TabContent value="billing">2 cards, and the address on each invoice.</TabContent>
      <TabContent value="alerts">14 alerts, sent by email at 9 am.</TabContent>
    </Tabs>
  )
}
