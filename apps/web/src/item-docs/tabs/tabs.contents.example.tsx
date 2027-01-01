import {
  File02Icon,
  Invoice03Icon,
  Message01Icon,
  Settings01Icon,
  UserIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import {
  TabAddon,
  TabContent,
  TabGroup,
  TabItem,
  TabLabel,
  TabMedia,
  Tabs,
} from "@/components/tabs.tsx"

export function TabsContents(): React.ReactElement {
  return (
    <div className="flex w-full max-w-lg flex-col gap-page">
      <Tabs defaultValue="invoices">
        <TabGroup aria-label="Harbour Print">
          <TabItem value="invoices">
            <TabMedia>
              <HugeiconsIcon icon={Invoice03Icon} />
            </TabMedia>
            <TabLabel>Invoices</TabLabel>
            <TabAddon>12</TabAddon>
          </TabItem>
          <TabItem value="files">
            <TabMedia>
              <HugeiconsIcon icon={File02Icon} />
            </TabMedia>
            <TabLabel>Files</TabLabel>
            <TabAddon>2</TabAddon>
          </TabItem>
          <TabItem value="contacts">
            <TabMedia>
              <HugeiconsIcon icon={UserIcon} />
            </TabMedia>
            <TabLabel>Contacts</TabLabel>
            <TabAddon>3</TabAddon>
          </TabItem>
        </TabGroup>
        <TabContent value="invoices">12 invoices, and 2 of them are due this week.</TabContent>
        <TabContent value="files">The signed contract and its price list.</TabContent>
        <TabContent value="contacts">Ada Osei, Jun Park and Mara Lind.</TabContent>
      </Tabs>
      <Tabs defaultValue="messages">
        <TabGroup aria-label="Invoice INV-204">
          <TabItem value="messages" label="Messages">
            <TabMedia>
              <HugeiconsIcon icon={Message01Icon} />
            </TabMedia>
          </TabItem>
          <TabItem value="settings" label="Settings">
            <TabMedia>
              <HugeiconsIcon icon={Settings01Icon} />
            </TabMedia>
          </TabItem>
        </TabGroup>
        <TabContent value="messages">Ada replied yesterday about the March proof.</TabContent>
        <TabContent value="settings">Reminders go out 3 days before it is due.</TabContent>
      </Tabs>
    </div>
  )
}
