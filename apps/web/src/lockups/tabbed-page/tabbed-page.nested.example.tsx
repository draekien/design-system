import * as React from "react"
import { Button } from "@/components/button.tsx"
import { TabContent, TabGroup, TabItem, TabLabel, Tabs } from "@/components/tabs.tsx"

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
      <TabGroup aria-label="Button">
        <TabItem value="overview">
          <TabLabel>Overview</TabLabel>
        </TabItem>
        <TabItem value="guidelines">
          <TabLabel>Guidelines</TabLabel>
        </TabItem>
      </TabGroup>
      <TabContent value="overview">
        <Tabs defaultValue="action" orientation={isNarrow ? "horizontal" : "vertical"}>
          <TabGroup aria-label="Examples">
            <TabItem value="action">
              <TabLabel>Main action</TabLabel>
            </TabItem>
            <TabItem value="delete">
              <TabLabel>Destructive action</TabLabel>
            </TabItem>
          </TabGroup>
          <TabContent value="action">
            <Button>New invoice</Button>
          </TabContent>
          <TabContent value="delete">
            <Button color="destructive">Delete invoice</Button>
          </TabContent>
        </Tabs>
      </TabContent>
      <TabContent value="guidelines">Give each surface one primary button.</TabContent>
    </Tabs>
  )
}
