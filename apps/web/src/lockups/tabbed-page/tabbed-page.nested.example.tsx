import * as React from "react"
import { Button } from "@/components/button.tsx"
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/tabs.tsx"

const narrow = "(width < 40rem)"

function watchNarrow(onChange: () => void): () => void {
  const query = window.matchMedia(narrow)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}

export function TabbedPageNested(): React.ReactElement {
  const isNarrow = React.useSyncExternalStore(
    watchNarrow,
    () => window.matchMedia(narrow).matches,
    () => false
  )
  return (
    <Tabs defaultValue="overview" className="w-full max-w-lg">
      <TabsList aria-label="Button">
        <TabsTab value="overview">Overview</TabsTab>
        <TabsTab value="guidelines">Guidelines</TabsTab>
      </TabsList>
      <TabsPanel value="overview">
        <Tabs defaultValue="action" orientation={isNarrow ? "horizontal" : "vertical"}>
          <TabsList aria-label="Examples">
            <TabsTab value="action">Main action</TabsTab>
            <TabsTab value="delete">Destructive action</TabsTab>
          </TabsList>
          <TabsPanel value="action">
            <Button>New invoice</Button>
          </TabsPanel>
          <TabsPanel value="delete">
            <Button color="destructive">Delete invoice</Button>
          </TabsPanel>
        </Tabs>
      </TabsPanel>
      <TabsPanel value="guidelines">Give each surface one primary button.</TabsPanel>
    </Tabs>
  )
}
