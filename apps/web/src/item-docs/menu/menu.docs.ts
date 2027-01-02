import type { Menu as BaseMenu } from "@base-ui/react/menu"
import type {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemAddon,
  MenuItemLabel,
  MenuItemMedia,
  MenuItemShortcut,
  MenuLinkItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSubmenu,
  MenuSubmenuTrigger,
  MenuTrigger,
} from "@/components/menu.tsx"
import { type ApiTable, type ComponentDocs, renderProp, requireSource } from "../item-docs.ts"
import { MenuAboveBar } from "./menu.above-bar.example.tsx"
import { MenuLongList } from "./menu.long-list.example.tsx"
import { MenuRecordActions } from "./menu.record-actions.example.tsx"
import { MenuShortcuts } from "./menu.shortcuts.example.tsx"
import { MenuSubmenus } from "./menu.submenu.example.tsx"
import { MenuViewOptions } from "./menu.view-options.example.tsx"

export const menuSources = import.meta.glob<string>("./*.example.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

const itemParts: ComponentDocs["composition"]["children"] = [
  { name: "MenuItemMedia", item: null, children: [] },
  { name: "MenuItemLabel", item: null, children: [] },
  { name: "MenuItemAddon", item: null, children: [] },
  { name: "MenuItemShortcut", item: null, children: [] },
]

const className = { type: "string", required: false, default: null } as const

const color = { type: '"neutral" | "destructive"', required: false, default: '"neutral"' } as const

function baseUi(anchor: string) {
  return {
    label: `Base UI Menu.${anchor}`,
    href: "https://base-ui.com/react/components/menu#api-reference",
  }
}

const ref = { type: "Ref<HTMLElement>", required: false, default: null } as const

const span = { label: "<span>", href: null } as const

export const menuDocs: ComponentDocs = {
  kind: "component",
  summary: [
    { term: "Holds", detail: "actions, links and choices, opened by pressing a button" },
    { term: "Choice", detail: "checkbox items for on or off, radio items for one of several" },
    { term: "Submenu", detail: "opens beside its item on hover, press or arrow key" },
    { term: "Keyboard", detail: "arrow keys move, Escape closes" },
  ],
  usage: {
    imports: `import { Button } from "@/components/button"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/menu"
import { Separator } from "@/components/separator"`,
    code: `<Menu>
  <MenuTrigger render={<Button variant="filled" color="secondary" />}>Invoice actions</MenuTrigger>
  <MenuContent>
    <MenuItem onClick={duplicate}>Duplicate</MenuItem>
    <Separator />
    <MenuItem color="destructive" onClick={remove}>Delete draft</MenuItem>
  </MenuContent>
</Menu>`,
    description:
      "Use for actions or choices that need not stay on screen. Divide sets of items with Separator and put destructive actions last. Give every item an icon or none. Give an icon-only trigger an aria-label and a Tooltip.",
  },
  composition: {
    name: "Menu",
    item: null,
    children: [
      { name: "MenuTrigger", item: null, children: [] },
      {
        name: "MenuContent",
        item: null,
        children: [
          {
            name: "MenuGroup",
            item: null,
            children: [
              { name: "MenuGroupLabel", item: null, children: [] },
              { name: "MenuItem", item: null, children: itemParts },
              { name: "MenuLinkItem", item: null, children: itemParts },
              { name: "MenuCheckboxItem", item: null, children: itemParts },
            ],
          },
          { name: "Separator", item: "separator", children: [] },
          {
            name: "MenuRadioGroup",
            item: null,
            children: [
              { name: "MenuGroupLabel", item: null, children: [] },
              { name: "MenuRadioItem", item: null, children: itemParts },
            ],
          },
          {
            name: "MenuSubmenu",
            item: null,
            children: [
              { name: "MenuSubmenuTrigger", item: null, children: itemParts },
              { name: "MenuContent", item: null, children: [] },
            ],
          },
        ],
      },
    ],
  },
  examples: [
    {
      name: "menu-record-actions",
      title: "Record actions",
      description: "Use groups to name sets of actions, with the destructive one last.",
      Preview: MenuRecordActions,
      source: requireSource(menuSources, "./menu.record-actions.example.tsx"),
    },
    {
      name: "menu-shortcuts",
      title: "Shortcut keys",
      description: "Show a shortcut only for a key you bind, here on the trigger and menu.",
      Preview: MenuShortcuts,
      source: requireSource(menuSources, "./menu.shortcuts.example.tsx"),
    },
    {
      name: "menu-view-options",
      title: "View options",
      description: "Use checkbox and radio items for choices the menu stays open to change.",
      Preview: MenuViewOptions,
      source: requireSource(menuSources, "./menu.view-options.example.tsx"),
    },
    {
      name: "menu-submenu",
      title: "Submenus",
      description: "Use a submenu for a set of values that belongs to one action.",
      Preview: MenuSubmenus,
      source: requireSource(menuSources, "./menu.submenu.example.tsx"),
    },
    {
      name: "menu-long-list",
      title: "Long list",
      description:
        "Use for names that come from data, which can be too long or too many for the menu.",
      Preview: MenuLongList,
      source: requireSource(menuSources, "./menu.long-list.example.tsx"),
    },
    {
      name: "menu-above-bar",
      title: "Above a bar",
      description: "Use the top side and end alignment for a button at a bar's end.",
      Preview: MenuAboveBar,
      source: requireSource(menuSources, "./menu.above-bar.example.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "Menu",
      spreads: baseUi("Root"),
      props: {} satisfies ApiTable<typeof Menu, typeof BaseMenu.Root>,
    },
    {
      kind: "part",
      name: "MenuTrigger",
      spreads: baseUi("Trigger"),
      props: {} satisfies ApiTable<typeof MenuTrigger, typeof BaseMenu.Trigger>,
    },
    {
      kind: "part",
      name: "MenuContent",
      spreads: baseUi("Popup"),
      props: {
        side: {
          type: '"top" | "right" | "bottom" | "left" | "inline-start" | "inline-end"',
          required: false,
          default: '"bottom", or "inline-end" in a submenu',
        },
        align: { type: '"start" | "center" | "end"', required: false, default: '"start"' },
        sideOffset: { type: "number | function", required: false, default: "4" },
        container: { type: "HTMLElement | ref", required: false, default: null },
        className,
      } satisfies ApiTable<typeof MenuContent, typeof BaseMenu.Popup>,
    },
    {
      kind: "part",
      name: "MenuGroup",
      spreads: baseUi("Group"),
      props: { className } satisfies ApiTable<typeof MenuGroup, typeof BaseMenu.Group>,
    },
    {
      kind: "part",
      name: "MenuGroupLabel",
      spreads: baseUi("GroupLabel"),
      props: { className } satisfies ApiTable<typeof MenuGroupLabel, typeof BaseMenu.GroupLabel>,
    },
    {
      kind: "part",
      name: "MenuItem",
      spreads: baseUi("Item"),
      props: { color, className, ref } satisfies ApiTable<typeof MenuItem, typeof BaseMenu.Item>,
    },
    {
      kind: "part",
      name: "MenuLinkItem",
      spreads: baseUi("LinkItem"),
      props: { color, className, ref } satisfies ApiTable<
        typeof MenuLinkItem,
        typeof BaseMenu.LinkItem
      >,
    },
    {
      kind: "part",
      name: "MenuCheckboxItem",
      spreads: baseUi("CheckboxItem"),
      props: { className, ref } satisfies ApiTable<
        typeof MenuCheckboxItem,
        typeof BaseMenu.CheckboxItem
      >,
    },
    {
      kind: "part",
      name: "MenuRadioGroup",
      spreads: baseUi("RadioGroup"),
      props: { className } satisfies ApiTable<typeof MenuRadioGroup, typeof BaseMenu.RadioGroup>,
    },
    {
      kind: "part",
      name: "MenuRadioItem",
      spreads: baseUi("RadioItem"),
      props: { className, ref } satisfies ApiTable<typeof MenuRadioItem, typeof BaseMenu.RadioItem>,
    },
    {
      kind: "part",
      name: "MenuSubmenu",
      spreads: baseUi("SubmenuRoot"),
      props: {} satisfies ApiTable<typeof MenuSubmenu, typeof BaseMenu.SubmenuRoot>,
    },
    {
      kind: "part",
      name: "MenuSubmenuTrigger",
      spreads: baseUi("SubmenuTrigger"),
      props: { className, ref } satisfies ApiTable<
        typeof MenuSubmenuTrigger,
        typeof BaseMenu.SubmenuTrigger
      >,
    },
    {
      kind: "part",
      name: "MenuItemMedia",
      spreads: span,
      props: { render: renderProp } satisfies ApiTable<typeof MenuItemMedia, "span">,
    },
    {
      kind: "part",
      name: "MenuItemLabel",
      spreads: span,
      props: { render: renderProp } satisfies ApiTable<typeof MenuItemLabel, "span">,
    },
    {
      kind: "part",
      name: "MenuItemAddon",
      spreads: span,
      props: { render: renderProp } satisfies ApiTable<typeof MenuItemAddon, "span">,
    },
    {
      kind: "part",
      name: "MenuItemShortcut",
      spreads: span,
      props: {
        children: { type: "string", required: true, default: null },
        render: renderProp,
      } satisfies ApiTable<typeof MenuItemShortcut, "span">,
    },
  ],
}
