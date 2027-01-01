import type { Tabs as BaseTabs } from "@base-ui/react/tabs"
import type * as React from "react"
import type {
  TabAddon,
  TabContent,
  TabGroup,
  TabItem,
  TabLabel,
  TabMedia,
  Tabs,
} from "@/components/tabs.tsx"
import { type ApiTable, type ComponentDocs, renderProp, requireSource } from "../item-docs.ts"
import { TabsContents } from "./tabs.contents.example.tsx"
import { TabsLinks } from "./tabs.links.example.tsx"
import { TabsSlow } from "./tabs.slow.example.tsx"
import { TabsVertical } from "./tabs.vertical.example.tsx"

export const tabsSources = import.meta.glob<string>("./*.example.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

const reference = "https://base-ui.com/react/components/tabs#api-reference"

const trackProp = { type: "boolean", required: false, default: "true" } as const

const iconOnlyLabel = { type: "string", required: false, default: null } as const

const tabParts: ComponentDocs["composition"]["children"] = [
  { name: "TabMedia", item: null, children: [] },
  { name: "TabLabel", item: null, children: [] },
  { name: "TabAddon", item: null, children: [] },
]

export const tabsDocs: ComponentDocs = {
  kind: "component",
  summary: [
    { term: "Holds", detail: "views of one subject, with one open and no content in two of them" },
    { term: "Direction", detail: "a row, or a column beside the view" },
    { term: "Tab", detail: "text with an icon, a count or both; or an icon with a tooltip" },
    { term: "Keyboard", detail: "arrow keys move between tabs and open each one" },
    { term: "Links", detail: "a tab can be a link, so the address holds the open view" },
  ],
  usage: {
    imports: `import { TabAddon, TabContent, TabGroup, TabItem, TabLabel, Tabs } from "@/components/tabs"`,
    code: `<Tabs defaultValue="invoices">
  <TabGroup aria-label="Supplier">
    <TabItem value="invoices">
      <TabLabel>Invoices</TabLabel>
      <TabAddon>12</TabAddon>
    </TabItem>
    <TabItem value="files"><TabLabel>Files</TabLabel></TabItem>
  </TabGroup>
  <TabContent value="invoices">…</TabContent>
  <TabContent value="files">…</TabContent>
</Tabs>`,
    description:
      "Pass label to a TabItem that holds only an icon. To keep the open view in the address, pass a link to each TabItem through render, and set value on Tabs from the address. Set orientation to vertical only where the page has room for a column.",
  },
  composition: {
    name: "Tabs",
    item: null,
    children: [
      {
        name: "TabGroup",
        item: null,
        children: [
          {
            name: "TabItem",
            item: null,
            children: tabParts,
          },
        ],
      },
      { name: "TabContent", item: null, children: [] },
    ],
  },
  examples: [
    {
      name: "tabs-contents",
      title: "Tab contents",
      description: "Use text with an icon or a count; an icon alone takes a label.",
      Preview: TabsContents,
      source: requireSource(tabsSources, "./tabs.contents.example.tsx"),
    },
    {
      name: "tabs-vertical",
      title: "Vertical",
      description: "Use a column when there are many tabs or their text is long.",
      Preview: TabsVertical,
      source: requireSource(tabsSources, "./tabs.vertical.example.tsx"),
    },
    {
      name: "tabs-links",
      title: "Links",
      description: "Render each tab as a link to keep the open view in the query string.",
      Preview: TabsLinks,
      source: requireSource(tabsSources, "./tabs.links.example.tsx"),
    },
    {
      name: "tabs-slow",
      title: "Slow views",
      description: "Set activateOnFocus to false when a view takes time to load.",
      Preview: TabsSlow,
      source: requireSource(tabsSources, "./tabs.slow.example.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "Tabs",
      spreads: { label: "Base UI Tabs.Root", href: reference },
      props: {} satisfies ApiTable<typeof Tabs, typeof BaseTabs.Root>,
    },
    {
      kind: "part",
      name: "TabGroup",
      spreads: { label: "Base UI Tabs.List", href: reference },
      props: {
        track: trackProp,
      } satisfies ApiTable<typeof TabGroup, typeof BaseTabs.List>,
    },
    {
      kind: "part",
      name: "TabItem",
      spreads: { label: "Base UI Tabs.Tab", href: reference },
      props: {
        label: iconOnlyLabel,
      } satisfies ApiTable<typeof TabItem, React.ComponentType<BaseTabs.Tab.Props>>,
    },
    {
      kind: "part",
      name: "TabContent",
      spreads: { label: "Base UI Tabs.Panel", href: reference },
      props: {} satisfies ApiTable<typeof TabContent, typeof BaseTabs.Panel>,
    },
    {
      kind: "part",
      name: "TabMedia",
      spreads: { label: "<span>", href: null },
      props: { render: renderProp } satisfies ApiTable<typeof TabMedia, "span">,
    },
    {
      kind: "part",
      name: "TabLabel",
      spreads: { label: "<span>", href: null },
      props: { render: renderProp } satisfies ApiTable<typeof TabLabel, "span">,
    },
    {
      kind: "part",
      name: "TabAddon",
      spreads: { label: "<span>", href: null },
      props: { render: renderProp } satisfies ApiTable<typeof TabAddon, "span">,
    },
  ],
}
