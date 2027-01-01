import type * as React from "react"
import { TabContent, TabGroup, TabItem, TabLabel, Tabs } from "@/components/tabs.tsx"

export function TabsSlow(): React.ReactElement {
  return (
    <Tabs defaultValue="day" className="w-full max-w-lg">
      <TabGroup aria-label="Payment reports" activateOnFocus={false}>
        <TabItem value="day">
          <TabLabel>Daily totals</TabLabel>
        </TabItem>
        <TabItem value="suppliers">
          <TabLabel>By supplier</TabLabel>
        </TabItem>
        <TabItem value="late">
          <TabLabel>Late payments</TabLabel>
        </TabItem>
      </TabGroup>
      <TabContent value="day">31 payments were made on 1 March.</TabContent>
      <TabContent value="suppliers">Harbour Print was paid most, $12,840.</TabContent>
      <TabContent value="late">2 payments were late by more than a week.</TabContent>
    </Tabs>
  )
}
