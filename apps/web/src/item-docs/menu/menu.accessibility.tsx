import { MoreHorizontalIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import * as React from "react"

import { Button, ButtonMedia } from "@/components/button.tsx"
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuTrigger,
} from "@/components/menu.tsx"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip.tsx"
import { cn } from "@/lib/cn.ts"
import type { Accessibility } from "../accessibility.ts"
import { forcedInsetFocus } from "../forced-focus.ts"
import { Actions, Destructive, OpenMenu } from "./menu-samples.tsx"

function IconTrigger(): React.ReactElement {
  const [open, setOpen] = React.useState(false)
  return (
    <Menu open={open} onOpenChange={setOpen}>
      <Tooltip disabled={open}>
        <TooltipTrigger
          render={<MenuTrigger render={<Button variant="ghost" aria-label="Show actions" />} />}
        >
          <ButtonMedia>
            <HugeiconsIcon icon={MoreHorizontalIcon} />
          </ButtonMedia>
        </TooltipTrigger>
        <TooltipContent>Show actions</TooltipContent>
      </Tooltip>
      <MenuContent>
        <MenuItem>Duplicate</MenuItem>
      </MenuContent>
    </Menu>
  )
}

function Grouped(): React.ReactElement {
  return (
    <OpenMenu label="Invoice actions">
      <MenuGroup>
        <MenuGroupLabel>Payment</MenuGroupLabel>
        <MenuItem>Send reminder</MenuItem>
      </MenuGroup>
    </OpenMenu>
  )
}

export const menuAccessibility: Accessibility = {
  cases: [
    "Open a menu from its button and hear its name",
    "Move between items and run one",
    "Hear whether a choice is on or chosen, and change it",
    "Open a submenu and come back from it",
    "Close the menu and return to its button",
  ],
  topics: [
    {
      title: "Color contrast",
      body: "Text needs 4.5:1 and the focus ring 3:1. A destructive item's label says what it does, so the color is not the only cue.",
      examples: [
        {
          Specimen: () => <Actions />,
          text: "Items",
          measures: [{ term: "Label", foreground: "popover-foreground", background: "popover" }],
        },
        {
          Specimen: () => <Destructive />,
          text: "Destructive",
          measures: [{ term: "Text", foreground: "destructive", background: "popover" }],
        },
        {
          Specimen: () => <Actions editClassName="bg-muted" />,
          text: "Highlighted item",
          measures: [{ term: "Label", foreground: "popover-foreground", background: "muted" }],
        },
        {
          Specimen: () => <Destructive className="bg-muted" />,
          text: "Highlighted destructive item",
          measures: [{ term: "Text", foreground: "destructive", background: "muted" }],
        },
        {
          Specimen: Grouped,
          text: "Group label",
          measures: [{ term: "Text", foreground: "muted-foreground", background: "popover" }],
        },
      ],
    },
    {
      title: "Focus and target size",
      body: "Keyboard focus draws a 2px ring inside the item, over its tint. Items are 32px high, and 44px on a touch screen.",
      examples: [
        {
          Specimen: () => <Actions editClassName={cn("bg-muted", forcedInsetFocus)} />,
          text: "Ring against the surface",
          measures: [{ term: "Ring", foreground: "ring", background: "popover" }],
        },
        {
          Specimen: () => <Destructive className={cn("bg-muted", forcedInsetFocus)} />,
          text: "Ring against the tint",
          measures: [{ term: "Ring", foreground: "ring", background: "muted" }],
        },
      ],
    },
    {
      title: "State and name",
      body: "Screen readers announce a menu of items, its groups by their labels, and each choice as checked or not. A disabled item is announced as unavailable and stays reachable by arrow keys.",
      examples: [],
    },
    {
      title: "Reduced motion",
      body: "Menus and submenus unfurl from their trigger and close back to it; the items do not move. A submenu that replaces a sibling slides from its place. Under reduced motion they appear, change and disappear at once.",
      examples: [],
    },
  ],
  keyboard: {
    keys: [
      { keys: "Enter, Space, ↓ or ↑", action: "Open the menu from its button" },
      { keys: "↑ or ↓", action: "Move between items, looping at the ends" },
      { keys: "Home or End", action: "Move to the first or last item" },
      { keys: "A letter", action: "Move to the next item that starts with it" },
      { keys: "Enter or Space", action: "Run an action, or change a choice" },
      { keys: "→", action: "Open a submenu; ← in a right-to-left language" },
      { keys: "←", action: "Close a submenu; → in a right-to-left language" },
      { keys: "Esc", action: "Close the menu or submenu that has focus" },
    ],
    notes: [
      "A menu with a checked radio item opens on that item.",
      "A checkbox or radio item leaves the menu open; an action or a link closes it.",
      "A key shown in an item is not bound by the menu.",
      "A letter bound as a shortcut runs its item instead of moving to one.",
    ],
  },
  labelling: {
    body: "A menu takes its name from its button, and a group from its label; without a label, give the group an aria-label. An item's name is its label followed by its addon. An icon-only button takes an aria-label and a tooltip with the same words.",
    examples: [
      { role: "button", name: "Show actions", Specimen: IconTrigger },
      { role: "menu", name: "Invoice actions", Specimen: Grouped },
      { role: "group", name: "Payment", Specimen: Grouped },
      { role: "menuitem", name: "Send reminder", Specimen: Grouped },
    ],
  },
}
