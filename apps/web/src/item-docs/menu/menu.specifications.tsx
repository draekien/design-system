import { Folder01Icon, Mail01Icon, PencilEdit02Icon, UserIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type * as React from "react"

import {
  MenuCheckboxItem,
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
} from "@/components/menu.tsx"
import { Separator } from "@/components/separator.tsx"
import { cn } from "@/lib/cn.ts"
import { AnatomyContainer, AnatomyPart } from "../../playground/anatomy.tsx"
import { forcedInsetFocus } from "../forced-focus.ts"
import { px, type SourcedState, type Specification } from "../specification.ts"
import {
  Actions,
  AnatomyItem,
  AnatomyRow,
  IconRow,
  OpenMenu,
  OpenSubmenu,
} from "./menu-samples.tsx"

export const menuStates = [
  {
    name: "Rest",
    change: null,
    from: ["bg-popover", "min-h-8"],
    Specimen: () => <Actions />,
  },
  {
    name: "Highlighted",
    change: "A tint under the item at the pointer or the arrow keys",
    from: ["data-highlighted:bg-muted"],
    Specimen: () => <Actions editClassName="bg-muted" />,
  },
  {
    name: "Focus",
    change: "2px ring inside the item, over the tint",
    from: [
      "focus-visible:outline-2",
      "focus-visible:-outline-offset-2",
      "focus-visible:outline-ring",
    ],
    Specimen: () => <Actions editClassName={cn("bg-muted", forcedInsetFocus)} />,
  },
  {
    name: "Checked",
    change: "A tick at the end of the item",
    from: [],
    Specimen: () => (
      <OpenMenu label="View options">
        <MenuCheckboxItem checked={true}>Owner</MenuCheckboxItem>
        <MenuCheckboxItem>Due date</MenuCheckboxItem>
      </OpenMenu>
    ),
  },
  {
    name: "Disabled",
    change: "The item's contents at 50% opacity; arrow keys still reach it",
    from: ["data-disabled:[&>:not([data-slot=menu-item-addon])]:opacity-50"],
    Specimen: () => <Actions disabled={true} />,
  },
  {
    name: "Submenu open",
    change: "The item that opened the submenu keeps its tint",
    from: ["data-popup-open:bg-muted"],
    Specimen: () => <OpenSubmenu />,
  },
] as const satisfies ReadonlyArray<SourcedState>

function MenuAnatomy(): React.ReactElement {
  return (
    <AnatomyContainer n={1}>
      <div
        data-anatomy-box
        className="flex w-64 flex-col gap-run rounded-lg bg-popover p-1 text-popover-foreground shadow-popover ring-1 ring-border ring-inset"
      >
        <AnatomyRow>
          <AnatomyPart n={2} side="up" className="h-4 sm:h-4">
            <MenuItemMedia>
              <HugeiconsIcon icon={PencilEdit02Icon} />
            </MenuItemMedia>
          </AnatomyPart>
          <AnatomyPart n={3} side="up" className="h-5 sm:h-5">
            <MenuItemLabel>Edit invoice</MenuItemLabel>
          </AnatomyPart>
          <AnatomyPart n={4} side="up" className="ms-auto h-5 sm:h-5">
            <MenuItemShortcut>E</MenuItemShortcut>
          </AnatomyPart>
        </AnatomyRow>
        <AnatomyItem icon={UserIcon} label="Owner" mark="M3.5 8.5l3 3 6-7" />
        <AnatomyItem icon={Folder01Icon} label="Move to" mark="M6 4l4 4-4 4" />
        <Separator className="-mx-1 my-1 w-auto" />
        <div className="flex px-2 py-1 text-label text-muted-foreground">
          <AnatomyPart n={5} side="down" className="h-4 w-full justify-center sm:h-4">
            <span className="w-full">Share</span>
          </AnatomyPart>
        </div>
        <AnatomyRow>
          <IconRow icon={Mail01Icon} label="Email" />
          <AnatomyPart n={6} side="down" className="ms-auto h-4 sm:h-4">
            <MenuItemAddon className="max-w-none">2</MenuItemAddon>
          </AnatomyPart>
        </AnatomyRow>
      </div>
    </AnatomyContainer>
  )
}

const itemMeasures = [
  px(32, "min-h-8"),
  px(44, "pointer-coarse:min-h-hit-coarse"),
  px(8, "px-2"),
  px(6, "rounded-sm"),
]

export const menuSpecification: Specification = {
  configurations: [
    {
      setting: "Side",
      values: "`bottom` (default), `top`, `left`, `right`; a submenu opens at `inline-end`",
      unavailable: null,
    },
    { setting: "Align", values: "`start` (default), `center`, `end`", unavailable: null },
    { setting: "Distance", values: "4px (default), any `sideOffset`", unavailable: null },
    { setting: "Container", values: "`<body>` (default), any element", unavailable: null },
    { setting: "Item color", values: "`neutral` (default), `destructive`", unavailable: null },
    { setting: "Disabled", values: "On, off", unavailable: "Not on `MenuLinkItem`" },
  ],
  variants: [
    {
      by: "Item",
      rows: [
        {
          name: "MenuItem",
          use: "An action; pressing it closes the menu",
          Specimen: () => (
            <OpenMenu>
              <MenuItem>Duplicate</MenuItem>
            </OpenMenu>
          ),
        },
        {
          name: "MenuLinkItem",
          use: "A link to another page; pressing it closes the menu",
          Specimen: () => (
            <OpenMenu>
              <MenuLinkItem href="#client">Open client</MenuLinkItem>
            </OpenMenu>
          ),
        },
        {
          name: "MenuCheckboxItem",
          use: "A choice that is on or off; the menu stays open",
          Specimen: () => (
            <OpenMenu label="View options">
              <MenuCheckboxItem checked={true}>Owner</MenuCheckboxItem>
            </OpenMenu>
          ),
        },
        {
          name: "MenuRadioItem",
          use: "One choice of several; the menu stays open",
          Specimen: () => (
            <OpenMenu label="Sort by">
              <MenuRadioGroup aria-label="Sort by" value="due">
                <MenuRadioItem value="due">Due date</MenuRadioItem>
                <MenuRadioItem value="name">Name</MenuRadioItem>
              </MenuRadioGroup>
            </OpenMenu>
          ),
        },
        {
          name: "MenuSubmenuTrigger",
          use: "Opens a set of items that belongs to one action",
          Specimen: () => (
            <OpenMenu>
              <MenuSubmenu>
                <MenuSubmenuTrigger>Move to</MenuSubmenuTrigger>
              </MenuSubmenu>
            </OpenMenu>
          ),
        },
      ],
    },
  ],
  anatomy: {
    Drawing: MenuAnatomy,
    parts: [
      {
        name: "Surface",
        details: [
          { label: "Width, at least", ...px(192, "min-w-48") },
          { label: "Width, at most", ...px(320, "max-w-80") },
          { label: "Height, at most", ...px(384, "max-h-96") },
          { label: "Padding", ...px(4, "p-1") },
          { label: "Radius", ...px(10, "rounded-lg") },
          { label: "Distance from trigger", ...px(4, "sideOffset = 4,") },
        ],
      },
      {
        name: "Item media",
        details: [
          { label: "Icon", ...px(16, "[&_svg]:size-4") },
          { label: "Tick and chevron", ...px(16, "[&>svg]:size-4") },
        ],
      },
      {
        name: "Item label",
        details: [
          { label: "Text", ...px(14, "text-sm") },
          { label: "Gap between parts", ...px(8, "gap-related") },
          { label: "Lines", value: "one, then truncated", from: "truncate" },
        ],
      },
      {
        name: "Item shortcut",
        details: [
          { label: "Height", ...px(18, "h-4.5") },
          { label: "Width, at least", ...px(18, "min-w-4.5") },
          { label: "Text", ...px(11, "text-hint") },
          { label: "Radius", ...px(4, "rounded-hint") },
          { label: "Color", value: "muted-foreground", from: "text-muted-foreground" },
        ],
      },
      {
        name: "Group label",
        details: [
          { label: "Text", ...px(12, "text-label") },
          { label: "Lines", value: "one, then truncated", from: "truncate" },
        ],
      },
      {
        name: "Item addon",
        details: [
          { label: "Text", ...px(12, "text-xs") },
          { label: "Color", value: "muted-foreground", from: "text-muted-foreground" },
          { label: "Width, at most", value: "half the item", from: "max-w-1/2" },
        ],
      },
    ],
  },
  colorColumn: "Part",
  colorParts: { border: "Ring" },
  color: [
    {
      name: "MenuContent",
      container: "bg-popover",
      label: "text-popover-foreground",
      border: "ring-border",
    },
    { name: "Highlighted item", container: "data-highlighted:bg-muted", label: null, border: null },
    { name: "Destructive item", container: null, label: "text-destructive", border: null },
    { name: "Group label", container: null, label: "text-muted-foreground", border: null },
    { name: "MenuItemAddon", container: null, label: "text-muted-foreground", border: null },
    {
      name: "MenuItemShortcut",
      container: "bg-foreground/6",
      label: "text-muted-foreground",
      border: null,
    },
  ],
  wideStates: true,
  states: menuStates,
  measurements: {
    heading: "Part",
    columns: ["Height", "Height on touch", "Side padding", "Radius"],
    rows: [{ name: "Item", cells: itemMeasures }],
  },
}
