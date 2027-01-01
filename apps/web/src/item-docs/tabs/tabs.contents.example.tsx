import {
  File02Icon,
  Invoice03Icon,
  Message01Icon,
  Settings01Icon,
  UserIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"
import { Tabs, TabsCount, TabsList, TabsPanel, TabsTab } from "@/components/tabs.tsx"

export function TabsContents(): React.ReactElement {
  return (
    <div className="flex w-full max-w-lg flex-col gap-page">
      <Tabs defaultValue="invoices">
        <TabsList aria-label="Harbour Print">
          <TabsTab value="invoices">
            <HugeiconsIcon icon={Invoice03Icon} data-icon="inline-start" aria-hidden="true" />
            Invoices
            <TabsCount>12</TabsCount>
          </TabsTab>
          <TabsTab value="files">
            <HugeiconsIcon icon={File02Icon} data-icon="inline-start" aria-hidden="true" />
            Files
            <TabsCount>2</TabsCount>
          </TabsTab>
          <TabsTab value="contacts">
            <HugeiconsIcon icon={UserIcon} data-icon="inline-start" aria-hidden="true" />
            Contacts
            <TabsCount>3</TabsCount>
          </TabsTab>
        </TabsList>
        <TabsPanel value="invoices">12 invoices, and 2 of them are due this week.</TabsPanel>
        <TabsPanel value="files">The signed contract and its price list.</TabsPanel>
        <TabsPanel value="contacts">Ada Osei, Jun Park and Mara Lind.</TabsPanel>
      </Tabs>
      <Tabs defaultValue="messages">
        <TabsList aria-label="Invoice INV-204">
          <TabsTab value="messages" label="Messages">
            <HugeiconsIcon icon={Message01Icon} aria-hidden="true" />
          </TabsTab>
          <TabsTab value="settings" label="Settings">
            <HugeiconsIcon icon={Settings01Icon} aria-hidden="true" />
          </TabsTab>
        </TabsList>
        <TabsPanel value="messages">Ada replied yesterday about the March proof.</TabsPanel>
        <TabsPanel value="settings">Reminders go out 3 days before it is due.</TabsPanel>
      </Tabs>
    </div>
  )
}
