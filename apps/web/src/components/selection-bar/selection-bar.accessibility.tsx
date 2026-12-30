import { SelectionBarMenuItem } from "@/components/selection-bar.tsx"
import type { Accessibility } from "../accessibility.ts"
import {
  DemoBar,
  DemoMenu,
  ExportAction,
  MenuItems,
} from "./selection-bar-parts.specifications.tsx"

export const selectionBarAccessibility: Accessibility = {
  cases: [
    "Hear how many records are selected",
    "Run an action on the selected records",
    "Open the rest of the actions",
    "Clear the selection",
  ],
  topics: [
    {
      title: "Color contrast",
      body: "Text needs 4.5:1 against its fill, and a focus ring needs 3:1 against what is around it. Measured on the default theme.",
      examples: [
        {
          Specimen: () => <DemoBar className="w-72 max-w-full" />,
          text: null,
          measures: [
            { term: "Text", foreground: "foreground", background: "background" },
            { term: "Label", foreground: "muted-foreground", background: "background" },
            { term: "Ring", foreground: "ring", background: "background" },
          ],
        },
        {
          Specimen: () => (
            <MenuItems>
              <SelectionBarMenuItem color="destructive">Void</SelectionBarMenuItem>
            </MenuItems>
          ),
          text: "Destructive item at rest",
          measures: [{ term: "Text", foreground: "destructive", background: "background" }],
        },
        {
          Specimen: () => (
            <MenuItems>
              <SelectionBarMenuItem color="destructive" className="bg-muted">
                Void
              </SelectionBarMenuItem>
            </MenuItems>
          ),
          text: "Destructive item highlighted",
          measures: [{ term: "Text", foreground: "destructive", background: "muted" }],
        },
      ],
    },
    {
      title: "Focus and target size",
      body: "A focused control draws a 2px ring. The bar's controls and menu items are 32px high, and 44px high on a touch screen.",
      examples: [],
    },
    {
      title: "Announcing the selection",
      body: "A polite live region reads the count each time it changes. Pass announcement to name the work or its result instead.",
      examples: [],
    },
    {
      title: "Focus when the bar closes",
      body: "The bar does not move focus when it opens or closes. Move focus to the selection or the result yourself, or it falls to the page.",
      examples: [],
    },
    {
      title: "Content under the bar",
      body: "The bar covers what is under it, including a focused row. Leave space below your content while records are selected.",
      examples: [],
    },
    {
      title: "While an action runs",
      body: "Actions and the menu stay focusable, are announced as disabled and ignore presses. Clear stays enabled.",
      examples: [],
    },
  ],
  keyboard: {
    keys: [
      { keys: "Tab", action: "Move to the next control in the bar" },
      { keys: "Space or Enter", action: "Activate the focused action, menu button or Clear" },
      { keys: "Down or Up arrow", action: "Move between menu items" },
      { keys: "Home or End", action: "Move to the first or last menu item" },
      { keys: "Esc in the menu", action: "Close the menu and return to its button" },
      { keys: "Esc in the bar", action: "Clear the selection, with useSelectionClear" },
    ],
    notes: [
      "Tab, Enter, Space and the menu keys come from the component. Esc to clear comes from the useSelectionClear hook.",
      "While a tooltip is open, the first Esc closes it and the next one clears.",
      "Hold and press-twice keys come from useHoldAction and useConfirmAction, spread on a SelectionBarAction.",
    ],
  },
  labelling: {
    body: "Name the bar with label, such as Selected invoices. Visible text names each action; the menu button and the cross come with a name and tooltip.",
    examples: [
      {
        role: "region",
        name: "Selected invoices",
        Specimen: () => <DemoBar className="w-72 max-w-full" menu={false} />,
      },
      { role: "button", name: "Export", Specimen: ExportAction },
      { role: "button", name: "Show actions", Specimen: DemoMenu },
      {
        role: "menuitem",
        name: "Record payment",
        Specimen: () => (
          <MenuItems>
            <SelectionBarMenuItem>Record payment</SelectionBarMenuItem>
          </MenuItems>
        ),
      },
    ],
  },
}
