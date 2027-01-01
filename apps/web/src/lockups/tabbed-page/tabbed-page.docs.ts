import { type LockupDocs, requireSource } from "../../item-docs/item-docs.ts"
import { tabsDocs } from "../../item-docs/tabs/tabs.docs.ts"
import { TabbedPageNested } from "./tabbed-page.nested.example.tsx"

const sources = import.meta.glob<string>("./tabbed-page.nested.example.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const tabbedPageDocs: LockupDocs = {
  kind: "lockup",
  usage: {
    imports: `import { TabAddon, TabContent, TabGroup, TabItem, TabLabel, Tabs } from "@/components/tabs"`,
    code: `<h1 id="title">Button</h1>
<Tabs defaultValue="overview">
  <TabGroup aria-labelledby="title">
    <TabItem value="overview"><TabLabel>Overview</TabLabel></TabItem>
    <TabItem value="changelog">
      <TabLabel>Changelog</TabLabel>
      <TabAddon>4</TabAddon>
    </TabItem>
  </TabGroup>
  <TabContent value="overview">…</TabContent>
  <TabContent value="changelog">…</TabContent>
</Tabs>`,
    description:
      "Name the list by the page's title. Give each view content no other view repeats. To keep the open view in the address, render each TabItem as a link.",
  },
  composition: {
    name: "TabbedPage",
    item: null,
    children: [{ ...tabsDocs.composition, item: "tabs" }],
  },
  examples: [
    {
      name: "tabbed-page-nested",
      title: "Views inside a view",
      description:
        "On a wide page, put the inner tabs in a column, so the two sets do not look like one.",
      Preview: TabbedPageNested,
      source: requireSource(sources, "./tabbed-page.nested.example.tsx"),
    },
  ],
}
