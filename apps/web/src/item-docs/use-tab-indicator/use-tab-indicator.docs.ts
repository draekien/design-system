import { type LibDocs, requireSource } from "../item-docs.ts"
import { tabsSources } from "../tabs/tabs.docs.ts"
import { TabsLinks } from "../tabs/tabs.links.example.tsx"

export const useTabIndicatorDocs: LibDocs = {
  kind: "lib",
  usage: {
    imports: `import { TabLabel, TabsLink, TabsNav } from "@/components/tabs"
import { useTabIndicator } from "@/hooks/use-tab-indicator"`,
    code: `const indicator = useTabIndicator()

<TabsNav aria-label="Invoice" {...indicator}>
  <TabsLink href="/invoice" aria-current="page"><TabLabel>Details</TabLabel></TabsLink>
  <TabsLink href="/invoice/payments"><TabLabel>Payments</TabLabel></TabsLink>
</TabsNav>`,
    description:
      "Without the hook, TabsNav draws the fill and bar on the open link and they do not slide. Tabs needs no hook.",
  },
  examples: [
    {
      name: "use-tab-indicator-links",
      title: "Links",
      description: "Open another page to see the fill and bar slide to its link.",
      Preview: TabsLinks,
      source: requireSource(tabsSources, "./tabs.links.example.tsx"),
    },
  ],
  api: [
    {
      kind: "function",
      name: "useTabIndicator",
      signature: "useTabIndicator(): { ref }",
      description: `Follows the link with aria-current="page", and measures again when a link is added, removed or changes size. It writes the position on the element, so your component does not render again.`,
    },
  ],
}
