import {
  Copy01Icon,
  Delete02Icon,
  MoreHorizontalIcon,
  PencilEdit02Icon,
} from "@hugeicons/core-free-icons"

import {
  MenuCheckboxItem,
  MenuItem,
  MenuItemAddon,
  MenuItemLabel,
  MenuItemShortcut,
  MenuLinkItem,
  MenuRadioGroup,
  MenuRadioItem,
} from "@/components/menu.tsx"
import { Separator } from "@/components/separator.tsx"
import type { Guidelines } from "../guideline.ts"
import { OpenTooltip } from "../tooltip/tooltip-open.specifications.tsx"
import { MenuAboveBar } from "./menu.above-bar.example.tsx"
import { Actions, IconRow, OpenMenu, OpenSubmenu } from "./menu-samples.tsx"

export const menuGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Use a menu for actions or choices that need not stay on screen. Controls that stay on screen are not a menu. Past about ten items, use a control the caller can search.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Occasional actions on one record wait behind one button.",
        Specimen: () => <Actions />,
      },
      {
        verdict: "dont",
        caption: "A single action behind a menu costs an extra press.",
        Specimen: () => (
          <OpenMenu>
            <MenuItem>Duplicate</MenuItem>
          </OpenMenu>
        ),
      },
    ],
  },
  {
    id: "order",
    title: "Order and separators",
    body: "Divide sets of items, and groups, with Separator. Destructive actions go last, after one.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "The line keeps the destructive action apart from the rest.",
        Specimen: () => <Actions />,
      },
      {
        verdict: "dont",
        caption: "A destructive action between others is easy to press by mistake.",
        Specimen: () => (
          <OpenMenu>
            <MenuItem>Edit</MenuItem>
            <MenuItem color="destructive">Delete</MenuItem>
            <MenuItem>Duplicate</MenuItem>
          </OpenMenu>
        ),
      },
    ],
  },
  {
    id: "destructive",
    title: "Destructive items",
    body: 'Set color="destructive" on an action that removes or cannot be undone. Its label says what it does, so the color is not the only cue. Where the action can be undone, run it and offer Undo; where it cannot, open a dialog from the item.',
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "The label names the removal.",
        Specimen: () => (
          <OpenMenu>
            <MenuItem>
              <IconRow icon={Copy01Icon} label="Duplicate" />
            </MenuItem>
            <Separator />
            <MenuItem color="destructive">
              <IconRow icon={Delete02Icon} label="Delete draft" />
            </MenuItem>
          </OpenMenu>
        ),
      },
    ],
  },
  {
    id: "disabled",
    title: "Disabled items",
    body: "Disable an item the caller cannot use now but could, and state in its MenuItemAddon why, or who can change that. Leave out an item that can never apply to the record or the caller. Keep the reason short: it truncates at half the item.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "The reason says who can lift the block.",
        Specimen: () => (
          <OpenMenu>
            <MenuItem>Duplicate</MenuItem>
            <MenuItem disabled={true}>
              <MenuItemLabel>Approve</MenuItemLabel>
              <MenuItemAddon>Admins only</MenuItemAddon>
            </MenuItem>
          </OpenMenu>
        ),
      },
      {
        verdict: "dont",
        caption: "A disabled item with no reason leaves the caller stuck.",
        Specimen: () => (
          <OpenMenu>
            <MenuItem>Duplicate</MenuItem>
            <MenuItem disabled={true}>Approve</MenuItem>
          </OpenMenu>
        ),
      },
    ],
  },
  {
    id: "icons",
    title: "Icons",
    body: "Give every item in a menu an icon in MenuItemMedia, or give none.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Every label starts on the same edge.",
        Specimen: () => <Actions />,
      },
      {
        verdict: "dont",
        caption: "One icon among plain items breaks the label edge.",
        Specimen: () => (
          <OpenMenu>
            <MenuItem>
              <IconRow icon={PencilEdit02Icon} label="Edit" />
            </MenuItem>
            <MenuItem>Duplicate</MenuItem>
            <MenuItem>Archive</MenuItem>
          </OpenMenu>
        ),
      },
    ],
  },
  {
    id: "labels",
    title: "Labels",
    body: "Label an action with one verb and at most one noun, with no ellipsis. Long labels truncate, so keep the difference between items at the start, and give an item that can truncate a tooltip with useTruncatedTooltip. Keep submenu names short, because a pointer cannot read a truncated one. A touch screen shows no tooltip, so shorten the name or use another control there.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Each label names its action in two words.",
        Specimen: () => (
          <OpenMenu>
            <MenuItem>Record payment</MenuItem>
            <MenuItem>Send reminder</MenuItem>
          </OpenMenu>
        ),
      },
      {
        verdict: "dont",
        caption: "Long sentences truncate before their difference shows.",
        Specimen: () => (
          <div className="flex w-0 flex-1 justify-center">
            <OpenMenu>
              <MenuItem>Click here to send the client a notice about the payment</MenuItem>
              <MenuItem>Click here to send the client a notice about the contract</MenuItem>
            </OpenMenu>
          </div>
        ),
      },
    ],
  },
  {
    id: "choices",
    title: "Choices",
    body: "Checkbox items and radio items keep the menu open, so several choices change in one visit.",
    options: [
      {
        name: "MenuCheckboxItem",
        use: "A choice that is on or off by itself.",
        Specimen: () => (
          <OpenMenu label="View options">
            <MenuCheckboxItem checked={true}>Owner</MenuCheckboxItem>
            <MenuCheckboxItem>Due date</MenuCheckboxItem>
          </OpenMenu>
        ),
      },
      {
        name: "MenuRadioGroup",
        use: "One choice of several, such as a sort order.",
        Specimen: () => (
          <OpenMenu label="Sort by">
            <MenuRadioGroup aria-label="Sort by" value="due">
              <MenuRadioItem value="due">Due date</MenuRadioItem>
              <MenuRadioItem value="name">Name</MenuRadioItem>
            </MenuRadioGroup>
          </OpenMenu>
        ),
      },
    ],
    examples: [],
  },
  {
    id: "links",
    title: "Links",
    body: "Use MenuLinkItem to go to another page, and pass a router's link as render. Pressing it closes the menu. It cannot be disabled, so leave out a link the caller cannot follow.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "A real link can be opened in a new tab.",
        Specimen: () => (
          <OpenMenu>
            <MenuLinkItem href="#client">Open client</MenuLinkItem>
          </OpenMenu>
        ),
      },
    ],
  },
  {
    id: "submenus",
    title: "Submenus",
    body: "Use a submenu for a set of values that belongs to one action. Keep frequent actions in the first menu. It opens as soon as the pointer reaches its item, and moves from one submenu item to the next. On a narrow screen with no room beside it, a submenu opens below or above its item, indented.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "The places to move to sit under one item.",
        Specimen: () => <OpenSubmenu />,
      },
    ],
  },
  {
    id: "shortcuts",
    title: "Shortcut keys",
    body: "A key shown in MenuItemShortcut is not bound. Bind it yourself, such as with useKeyBindings, before you show it. A bound letter runs its item instead of moving to the next item that starts with it.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Each key sits at the end of the item it runs.",
        Specimen: () => (
          <OpenMenu>
            <MenuItem aria-keyshortcuts="E">
              <MenuItemLabel>Edit task</MenuItemLabel>
              <MenuItemShortcut>E</MenuItemShortcut>
            </MenuItem>
            <MenuItem aria-keyshortcuts="D">
              <MenuItemLabel>Duplicate task</MenuItemLabel>
              <MenuItemShortcut>D</MenuItemShortcut>
            </MenuItem>
          </OpenMenu>
        ),
      },
    ],
  },
  {
    id: "icon-only-trigger",
    title: "Icon-only trigger",
    body: "Give an icon-only trigger an aria-label and a tooltip with the same words. Disable the tooltip while the menu is open.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Hover or focus names the button.",
        Specimen: () => <OpenTooltip label="Show actions" icon={MoreHorizontalIcon} />,
      },
    ],
  },
  {
    id: "placement",
    title: "Placement",
    body: 'A menu opens below the start of its button. In a bar at the bottom of the screen, set side="top" and align="end". Inside a dialog, pass the dialog as container.',
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "In a bar at the bottom, the menu opens above its button.",
        Specimen: () => <MenuAboveBar />,
      },
    ],
  },
]
