import { type LockupDocs, requireSource } from "../../item-docs/item-docs.ts"
import { tabsDocs } from "../../item-docs/tabs/tabs.docs.ts"
import { TabbedPageLinks } from "./tabbed-page.links.example.tsx"
import { TabbedPageNested } from "./tabbed-page.nested.example.tsx"

const sources = import.meta.glob<string>("./tabbed-page.{links,nested}.example.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const tabbedPageDocs: LockupDocs = {
  kind: "lockup",
  usage: {
    imports: `import { Tabs, TabsCount, TabsList, TabsPanel, TabsTab } from "@/components/tabs"`,
    code: `<h1 id="title">Button</h1>
<Tabs defaultValue="overview">
  <TabsList aria-labelledby="title">
    <TabsTab value="overview">Overview</TabsTab>
    <TabsTab value="changelog">
      Changelog
      <TabsCount>4</TabsCount>
    </TabsTab>
  </TabsList>
  <TabsPanel value="overview">…</TabsPanel>
  <TabsPanel value="changelog">…</TabsPanel>
</Tabs>`,
    description:
      "Name the list by the page's title. Give each view content no other view repeats. When each view has its own address, use TabsNav and TabsLink instead.",
  },
  composition: {
    name: "TabbedPage",
    item: null,
    children: [{ ...tabsDocs.composition, item: "tabs" }],
  },
  examples: [
    {
      name: "tabbed-page-links",
      title: "Views with addresses",
      description: "Use links when a person may share a view or go back to it.",
      Preview: TabbedPageLinks,
      source: requireSource(sources, "./tabbed-page.links.example.tsx"),
    },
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
