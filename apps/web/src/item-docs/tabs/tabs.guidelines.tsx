import { TabsCount, TabsTab } from "@/components/tabs.tsx"
import type { Guidelines } from "../guideline.ts"
import { FileIcon, InvoiceIcon, SettingsIcon } from "./tabs-icons.specifications.tsx"
import { Strip, Views } from "./tabs-parts.specifications.tsx"

export const tabsGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Use tabs for views of one subject that a person opens one at a time. Each view holds content that no other tab repeats. To filter a list or draw it another way, use a segmented control, which changes part of one view.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Each tab opens different content about the same supplier.",
        Specimen: () => (
          <Views
            views={[
              { name: "Invoices", content: "12 invoices, and 2 of them are due this week." },
              { name: "Contacts", content: "Ada Osei, Jun Park and Mara Lind." },
            ]}
          />
        ),
      },
      {
        verdict: "dont",
        caption: "Paid is a filter of all invoices, so the same invoice shows in two tabs.",
        Specimen: () => (
          <Views
            views={[
              { name: "All invoices", content: "INV-204, INV-198 and INV-190." },
              { name: "Paid", content: "INV-198 and INV-190." },
            ]}
          />
        ),
      },
    ],
  },
  {
    id: "contents",
    title: "Tab contents",
    body: "Give every tab in a list the same kind of content. Name a view with one or two nouns. Add a count when how many is worth knowing before opening. Keep the tab of a view a person cannot see, and let the view say why; a disabled tab gives no reason.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Every tab has an icon, so the labels line up as one set.",
        Specimen: () => (
          <Strip>
            <TabsTab value="invoices">
              <InvoiceIcon />
              Invoices
              <TabsCount>12</TabsCount>
            </TabsTab>
            <TabsTab value="files">
              <FileIcon />
              Files
              <TabsCount>3</TabsCount>
            </TabsTab>
          </Strip>
        ),
      },
      {
        verdict: "dont",
        caption: "A sentence is slow to compare with the tab beside it.",
        Specimen: () => (
          <Strip>
            <TabsTab value="invoices">See all of your invoices</TabsTab>
            <TabsTab value="files">Files</TabsTab>
          </Strip>
        ),
      },
      {
        verdict: "caution",
        caption: "Use icons alone only for symbols people already know. Each one needs a label.",
        Specimen: () => (
          <Strip>
            <TabsTab value="invoices" label="Invoices">
              <InvoiceIcon />
            </TabsTab>
            <TabsTab value="settings" label="Settings">
              <SettingsIcon />
            </TabsTab>
          </Strip>
        ),
      },
    ],
  },
  {
    id: "direction",
    title: "Direction",
    body: "Start with a row. Use a column for more than about six tabs or for longer text, and switch back to a row where the page is too narrow to hold both the column and its view.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "A column lines up long labels and their counts.",
        Specimen: () => (
          <Strip orientation="vertical">
            <TabsTab value="invoices">
              Invoices and credits
              <TabsCount>12</TabsCount>
            </TabsTab>
            <TabsTab value="files">
              Contracts
              <TabsCount>3</TabsCount>
            </TabsTab>
            <TabsTab value="contacts">
              Contacts
              <TabsCount>4</TabsCount>
            </TabsTab>
          </Strip>
        ),
      },
    ],
  },
  {
    id: "links",
    title: "Tabs or links",
    body: "When a view has its own address, use TabsNav and TabsLink. People can then share it, go back to it and open it in a new browser tab. They look the same as tabs.",
    options: [],
    examples: [],
  },
]
