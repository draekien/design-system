import type { Tabs as BaseTabs } from "@base-ui/react/tabs"
import type * as React from "react"
import type {
  Tabs,
  TabsCount,
  TabsLink,
  TabsList,
  TabsNav,
  TabsPanel,
  TabsTab,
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

export const tabsDocs: ComponentDocs = {
  kind: "component",
  summary: [
    { term: "Holds", detail: "views of one subject, with one open and no content in two of them" },
    { term: "Direction", detail: "a row, or a column beside the view" },
    { term: "Tab", detail: "text with an icon, a count or both; or an icon with a tooltip" },
    { term: "Keyboard", detail: "arrow keys move between tabs and open each one" },
    { term: "Links", detail: "TabsNav and TabsLink, for views that have their own addresses" },
  ],
  usage: {
    imports: `import {
  Tabs,
  TabsCount,
  TabsList,
  TabsPanel,
  TabsTab,
} from "@/components/tabs"`,
    code: `<Tabs defaultValue="invoices">
  <TabsList aria-label="Supplier">
    <TabsTab value="invoices">
      Invoices
      <TabsCount>12</TabsCount>
    </TabsTab>
    <TabsTab value="files">Files</TabsTab>
  </TabsList>
  <TabsPanel value="invoices">…</TabsPanel>
  <TabsPanel value="files">…</TabsPanel>
</Tabs>`,
    description:
      'Mark an icon before text data-icon="inline-start". Pass label to a tab that holds only an icon. Set orientation to vertical for a column, and back to horizontal where the page is too narrow for one.',
  },
  composition: {
    name: "Tabs",
    item: null,
    children: [
      {
        name: "TabsList",
        item: null,
        children: [
          {
            name: "TabsTab",
            item: null,
            children: [{ name: "TabsCount", item: null, children: [] }],
          },
        ],
      },
      { name: "TabsPanel", item: null, children: [] },
    ],
  },
  alsoComposes: [
    {
      name: "TabsNav",
      item: null,
      children: [
        {
          name: "TabsLink",
          item: null,
          children: [{ name: "TabsCount", item: null, children: [] }],
        },
      ],
    },
  ],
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
      description: "Use TabsNav when each view has its own address.",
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
      name: "TabsList",
      spreads: { label: "Base UI Tabs.List", href: reference },
      props: {
        track: trackProp,
      } satisfies ApiTable<typeof TabsList, typeof BaseTabs.List>,
    },
    {
      kind: "part",
      name: "TabsTab",
      spreads: { label: "Base UI Tabs.Tab", href: reference },
      props: {
        label: iconOnlyLabel,
      } satisfies ApiTable<typeof TabsTab, React.ComponentType<BaseTabs.Tab.Props>>,
    },
    {
      kind: "part",
      name: "TabsPanel",
      spreads: { label: "Base UI Tabs.Panel", href: reference },
      props: {} satisfies ApiTable<typeof TabsPanel, typeof BaseTabs.Panel>,
    },
    {
      kind: "part",
      name: "TabsCount",
      spreads: { label: "<span>", href: null },
      props: { render: renderProp } satisfies ApiTable<typeof TabsCount, "span">,
    },
    {
      kind: "part",
      name: "TabsNav",
      spreads: { label: "<nav>", href: null },
      props: {
        orientation: {
          type: '"horizontal" | "vertical"',
          required: false,
          default: '"horizontal"',
        },
        track: trackProp,
        render: renderProp,
      } satisfies ApiTable<typeof TabsNav, "nav">,
    },
    {
      kind: "part",
      name: "TabsLink",
      spreads: { label: "<a>", href: null },
      props: { label: iconOnlyLabel, render: renderProp } satisfies ApiTable<typeof TabsLink, "a">,
    },
  ],
}
