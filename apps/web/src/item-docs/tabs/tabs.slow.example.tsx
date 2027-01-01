import type * as React from "react"
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/tabs.tsx"

export function TabsSlow(): React.ReactElement {
  return (
    <Tabs defaultValue="day" className="w-full max-w-lg">
      <TabsList aria-label="Payment reports" activateOnFocus={false}>
        <TabsTab value="day">Daily totals</TabsTab>
        <TabsTab value="suppliers">By supplier</TabsTab>
        <TabsTab value="late">Late payments</TabsTab>
      </TabsList>
      <TabsPanel value="day">31 payments were made on 1 March.</TabsPanel>
      <TabsPanel value="suppliers">Harbour Print was paid most, $12,840.</TabsPanel>
      <TabsPanel value="late">2 payments were late by more than a week.</TabsPanel>
    </Tabs>
  )
}
