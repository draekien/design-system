import { Link, useSearch } from "@tanstack/react-router"
import type * as React from "react"
import { TabContent, TabGroup, TabItem, TabLabel, Tabs } from "@/components/tabs.tsx"

const views = [
  { value: "details", name: "Details", content: "Harbour Print, $12,840, due 15 January." },
  { value: "payments", name: "Payments", content: "2 payments, the last on 29 December." },
  { value: "history", name: "History", content: "Approved by Ada Osei on 20 December." },
] as const

export function TabsLinks(): React.ReactElement {
  const search = useSearch({ strict: false })
  const open = views.find(({ value }) => value === search.view) ?? views[0]
  return (
    <Tabs value={open.value} className="w-full max-w-lg">
      <TabGroup aria-label="Invoice INV-204">
        {views.map(({ value, name }) => (
          <TabItem
            key={value}
            value={value}
            render={
              <Link
                to="."
                search={(current) => ({ ...current, view: value })}
                replace
                resetScroll={false}
              />
            }
          >
            <TabLabel>{name}</TabLabel>
          </TabItem>
        ))}
      </TabGroup>
      {views.map(({ value, content }) => (
        <TabContent key={value} value={value}>
          {content}
        </TabContent>
      ))}
    </Tabs>
  )
}
