import { TabAddon, TabItem, TabLabel, TabsLink, TabsNav } from "@/components/tabs.tsx"
import type { Accessibility } from "../accessibility.ts"
import { forcedInsetFocus } from "../forced-focus.ts"
import { SettingsIcon } from "./tabs-icons.specifications.tsx"
import { Pair, Strip } from "./tabs-parts.specifications.tsx"

export const tabsAccessibility: Accessibility = {
  cases: [
    "Reach the tabs with one press of Tab, and move between them with the arrow keys",
    "Hear which tab is open and how many there are",
    "Tell which tab is open without relying on color",
  ],
  topics: [
    {
      title: "Color contrast",
      body: "Labels need 4.5:1, and the bar and the focus ring 3:1. The fill is under 3:1 against the page, so the bar and the stronger label mark the open tab. Measured on the default theme.",
      examples: [
        {
          Specimen: () => <Pair />,
          text: null,
          measures: [
            { term: "Label", foreground: "foreground", background: "secondary" },
            { term: "Text", foreground: "muted-foreground", background: "background" },
            { term: "Mark", foreground: "ring", background: "background" },
          ],
        },
        {
          Specimen: () => <Pair closed={{ className: forcedInsetFocus }} />,
          text: "Focused tab",
          measures: [{ term: "Ring", foreground: "ring", background: "background" }],
        },
      ],
    },
    {
      title: "Focus",
      body: "The list is one tab stop. Tab then moves to the open view, which takes focus so the keyboard can scroll it. In TabsNav, each link is a tab stop.",
      examples: [],
    },
    {
      title: "Pointer",
      body: "A tab opens when the pointer is released on it, so moving off before releasing opens nothing. Tabs are 44px high for touch.",
      examples: [],
    },
    {
      title: "Reduced motion",
      body: "The fill and bar move at once, and a press draws its shadow without the disk.",
      examples: [],
    },
  ],
  keyboard: {
    keys: [
      { keys: "Tab", action: "Move to the open tab, then to its view" },
      {
        keys: "Left, Right",
        action: "Open the previous or next tab in a row, and wrap at its ends",
      },
      {
        keys: "Up, Down",
        action: "Open the previous or next tab in a column, and wrap at its ends",
      },
      { keys: "Home, End", action: "Open the first or last tab" },
      { keys: "Enter, Space", action: "Open the focused tab, where arrow keys only move" },
    ],
    notes: ["A disabled tab takes focus and does not open."],
  },
  labelling: {
    body: "Name the list for the subject its views share. Give a tab that holds only an icon a label. Say a count's unit in an sr-only span where the tab's text does not.",
    examples: [
      { role: "tablist", name: "Harbour Print", Specimen: () => <Pair /> },
      { role: "tab", name: "Invoices 12", Specimen: () => <Pair /> },
      {
        role: "tab",
        name: "Settings",
        Specimen: () => (
          <Strip open="settings">
            <TabItem value="settings" label="Settings">
              <SettingsIcon />
            </TabItem>
          </Strip>
        ),
      },
      {
        role: "link",
        name: "Payments 2",
        Specimen: () => (
          <TabsNav aria-label="Invoice INV-204">
            <TabsLink href="#payments" aria-current="page">
              <TabLabel>Payments</TabLabel>
              <TabAddon>2</TabAddon>
            </TabsLink>
          </TabsNav>
        ),
      },
    ],
  },
}
