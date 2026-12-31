import type { Menu } from "@base-ui/react/menu"
import type { Button } from "@/components/button.tsx"
import type {
  SelectionBar,
  SelectionBarAction,
  SelectionBarActions,
  SelectionBarMenu,
  SelectionBarMenuItem,
  SelectionBarMenuSeparator,
} from "@/components/selection-bar.tsx"
import {
  type ApiTable,
  type ComponentDocs,
  labelProp,
  renderProp,
  requireSource,
  shortcutProp,
} from "../item-docs.ts"
import { SelectionBarHold } from "./selection-bar.hold.example.tsx"
import { SelectionBarRecords } from "./selection-bar.records.example.tsx"

export const selectionBarSources = import.meta.glob<string>(
  [
    "./*.tsx",
    "!./*.test.tsx",
    "!./*.specifications.tsx",
    "!./*.guidelines.tsx",
    "!./*.accessibility.tsx",
  ],
  {
    query: "?raw",
    import: "default",
    eager: true,
  }
)

const menuReference = "https://base-ui.com/react/components/menu#api-reference"

const stringProp = {
  type: "string",
  required: false,
  default: null,
} as const

const booleanProp = {
  type: "boolean",
  required: false,
  default: null,
} as const

export const selectionBarDocs: ComponentDocs = {
  kind: "component",
  summary: [
    { term: "Contents", detail: "the count, at most two actions, a menu and Clear, on one row" },
    { term: "Placement", detail: "fixed to the bottom of the viewport while records are selected" },
    { term: "Narrow", detail: "Clear is a cross below 40rem; the count is a number below 24rem" },
    { term: "Menu items", detail: "color is neutral (default) or destructive" },
    { term: "Running", detail: "pending disables actions and the menu; Clear stays enabled" },
    { term: "Announced", detail: "a live region reads the count, or your announcement" },
    { term: "Esc", detail: "clears the selection when you spread useSelectionClear on the bar" },
  ],
  usage: {
    imports: `import { SelectionBar, SelectionBarAction, SelectionBarActions } from "@/components/selection-bar"
import { useSelectionClear } from "@/hooks/use-selection"`,
    code: `const clear = useSelectionClear({ onClear: clearSelection })

<SelectionBar count={selected.length} label="Selected invoices" {...clear}>
  <SelectionBarActions>
    <SelectionBarAction onClick={exportSelected}>Export</SelectionBarAction>
  </SelectionBarActions>
</SelectionBar>`,
    description:
      "Use while records are selected. Give it the one or two actions used most and put the rest in SelectionBarMenu, destructive items last. Label each action with one verb and at most one noun, and on a phone keep one action in the bar.",
  },
  composition: {
    name: "SelectionBar",
    item: null,
    children: [
      {
        name: "SelectionBarActions",
        item: null,
        children: [{ name: "SelectionBarAction", item: null, children: [] }],
      },
      {
        name: "SelectionBarMenu",
        item: null,
        children: [
          { name: "SelectionBarMenuItem", item: null, children: [] },
          { name: "SelectionBarMenuSeparator", item: null, children: [] },
        ],
      },
    ],
  },
  examples: [
    {
      name: "selection-bar-records",
      title: "Selected records",
      description: "Tick a row to draw the bar over the page; Esc or Clear closes it.",
      Preview: SelectionBarRecords,
      source: requireSource(selectionBarSources, "./selection-bar.records.example.tsx"),
    },
    {
      name: "selection-bar-hold",
      title: "Checked action",
      description: "Use press and hold for an action that cannot be undone.",
      Preview: SelectionBarHold,
      source: requireSource(selectionBarSources, "./selection-bar.hold.example.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "SelectionBar",
      spreads: { label: "<section>", href: null },
      props: {
        count: { type: "number", required: true, default: null },
        label: labelProp,
        announcement: stringProp,
        pending: { type: "boolean", required: false, default: "false" },
        onClear: { type: "() => void", required: true, default: null },
        clearShortcut: shortcutProp,
        children: {
          type: "SelectionBarActions, SelectionBarMenu, or both",
          required: false,
          default: null,
        },
        render: renderProp,
      } satisfies ApiTable<typeof SelectionBar, "section">,
    },
    {
      kind: "part",
      name: "SelectionBarActions",
      spreads: { label: "<div>", href: null },
      props: {
        children: {
          type: "one or two SelectionBarAction elements",
          required: true,
          default: null,
        },
        render: renderProp,
      } satisfies ApiTable<typeof SelectionBarActions, "div">,
    },
    {
      kind: "part",
      name: "SelectionBarAction",
      spreads: { label: "Button", href: null },
      props: {} satisfies ApiTable<typeof SelectionBarAction, typeof Button>,
    },
    {
      kind: "part",
      name: "SelectionBarMenu",
      spreads: { label: "Base UI Menu.Popup", href: menuReference },
      props: {
        label: { type: "string", required: false, default: '"Show actions"' },
        container: { type: "HTMLElement | RefObject", required: false, default: null },
        open: booleanProp,
        defaultOpen: booleanProp,
        onOpenChange: { type: "(open, eventDetails) => void", required: false, default: null },
        modal: { type: "boolean", required: false, default: "true" },
        className: stringProp,
      } satisfies ApiTable<typeof SelectionBarMenu, typeof Menu.Popup>,
    },
    {
      kind: "part",
      name: "SelectionBarMenuItem",
      spreads: { label: "Base UI Menu.Item", href: menuReference },
      props: {
        color: { type: '"neutral" | "destructive"', required: false, default: '"neutral"' },
        className: stringProp,
        ref: { type: "Ref<HTMLElement>", required: false, default: null },
      } satisfies ApiTable<typeof SelectionBarMenuItem, typeof Menu.Item>,
    },
    {
      kind: "part",
      name: "SelectionBarMenuSeparator",
      spreads: { label: "Base UI Menu.Separator", href: menuReference },
      props: {
        className: stringProp,
      } satisfies ApiTable<typeof SelectionBarMenuSeparator, typeof Menu.Separator>,
    },
  ],
}
