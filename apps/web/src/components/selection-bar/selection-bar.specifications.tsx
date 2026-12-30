import * as React from "react"
import {
  SelectionBar,
  SelectionBarAction,
  SelectionBarActions,
  SelectionBarMenuItem,
} from "@/components/selection-bar.tsx"
import { AnatomyContainer, AnatomyPart } from "../../playground/anatomy.tsx"
import { forcedFocus } from "../forced-focus.ts"
import type { SourcedState, Specification } from "../specification.ts"
import { DemoBar, DemoMenu, MenuItems } from "./selection-bar-parts.specifications.tsx"

function numbered(bar: React.ReactNode): React.ReactNode {
  if (!React.isValidElement<{ children: ReadonlyArray<React.ReactNode> }>(bar)) {
    return bar
  }
  const [count, divider, actions, secondDivider, clear, cross] = bar.props.children
  return (
    <>
      <AnatomyPart n={2} side="up" className="h-8 sm:h-8">
        {count}
      </AnatomyPart>
      {divider}
      {actions}
      {secondDivider}
      <AnatomyPart n={5} side="down" className="h-8 sm:h-8">
        {clear}
        {cross}
      </AnatomyPart>
    </>
  )
}

function SelectionBarAnatomy(): React.ReactElement {
  return (
    <SelectionBar
      count={3}
      label="Selected invoices"
      announcement=""
      clearShortcut="Escape"
      onClear={() => {}}
      className="static w-full min-w-0"
      render={({ children, ...props }) => (
        <AnatomyContainer n={1}>
          <section {...props} data-anatomy-box>
            {numbered(children)}
          </section>
        </AnatomyContainer>
      )}
    >
      {[
        <AnatomyPart key="actions" n={3} side="down" className="h-8 sm:mx-0.5 sm:h-8">
          <SelectionBarActions>
            <SelectionBarAction>Export</SelectionBarAction>
          </SelectionBarActions>
        </AnatomyPart>,
        <AnatomyPart key="menu" n={4} side="up" className="h-8 sm:mx-0.5 sm:h-8">
          <DemoMenu />
        </AnatomyPart>,
      ]}
    </SelectionBar>
  )
}

export const selectionBarStates = [
  {
    name: "Rest",
    change: "Drawn narrow: Clear is a cross below 40rem, and the count is a number below 24rem",
    from: ["@max-hide:inline-flex", "@max-bar-abbreviate:sr-only", "@max-bar-abbreviate:hidden"],
    Specimen: () => <DemoBar />,
  },
  {
    name: "Action focused",
    change: "2px outline, 2px outside",
    from: ["focus-visible:outline-2", "focus-visible:outline-offset-2"],
    Specimen: () => (
      <DemoBar actions={<SelectionBarAction className={forcedFocus}>Export</SelectionBarAction>} />
    ),
  },
  {
    name: "Action disabled",
    change: "50% opacity, and the action stays focusable",
    from: ["data-disabled:opacity-50", "focusableWhenDisabled"],
    Specimen: () => <DemoBar actions={<SelectionBarAction disabled>Export</SelectionBarAction>} />,
  },
  {
    name: "Running",
    change: "The running action loads; the menu draws at 50% opacity and Clear does not change",
    from: ["disabled={disabled || pending}", "disabled={pending}"],
    Specimen: () => (
      <DemoBar pending actions={<SelectionBarAction loading>Export</SelectionBarAction>} />
    ),
  },
  {
    name: "Menu item highlighted",
    change: "A light fill",
    from: ["data-highlighted:bg-muted"],
    Specimen: () => (
      <MenuItems>
        <SelectionBarMenuItem className="bg-muted">Record payment</SelectionBarMenuItem>
      </MenuItems>
    ),
  },
  {
    name: "Menu item focused",
    change: "2px outline, inside the item",
    from: ["focus-visible:outline-2", "focus-visible:-outline-offset-2"],
    Specimen: () => (
      <MenuItems>
        <SelectionBarMenuItem className="bg-muted outline-2 -outline-offset-2 outline-ring outline-solid">
          Record payment
        </SelectionBarMenuItem>
      </MenuItems>
    ),
  },
  {
    name: "Menu item disabled",
    change: "50% opacity",
    from: ["data-disabled:opacity-50"],
    Specimen: () => (
      <MenuItems>
        <SelectionBarMenuItem disabled>Record payment</SelectionBarMenuItem>
      </MenuItems>
    ),
  },
] as const satisfies ReadonlyArray<SourcedState>

export const selectionBarSpecification: Specification = {
  colorColumn: "Part",
  variants: [
    {
      by: "Color",
      rows: [
        {
          name: 'color="neutral"',
          use: "For an action that leaves the records in place.",
          Specimen: () => (
            <MenuItems>
              <SelectionBarMenuItem>Record payment</SelectionBarMenuItem>
            </MenuItems>
          ),
        },
        {
          name: 'color="destructive"',
          use: "For an action that removes the records or cannot be undone.",
          Specimen: () => (
            <MenuItems>
              <SelectionBarMenuItem color="destructive">Void</SelectionBarMenuItem>
            </MenuItems>
          ),
        },
      ],
    },
    {
      by: "Content",
      rows: [
        {
          name: "One action and a menu",
          use: "For one action used most, with the rest in the menu.",
          Specimen: () => <DemoBar className="w-72 max-w-full" />,
        },
        {
          name: "Two actions",
          use: "For two actions used about as often.",
          Specimen: () => (
            <DemoBar
              className="w-72 max-w-full"
              menu={false}
              actions={[
                <SelectionBarAction key="send">Send</SelectionBarAction>,
                <SelectionBarAction key="export">Export</SelectionBarAction>,
              ]}
            />
          ),
        },
        {
          name: "Menu only",
          use: "For actions none of which is used more than the others.",
          Specimen: () => <DemoBar className="w-72 max-w-full" actions={null} />,
        },
      ],
    },
  ],
  configurations: [
    { setting: "Actions", values: "None, one or two", unavailable: null },
    { setting: "Menu", values: "On, off", unavailable: null },
    { setting: "Menu item color", values: "`neutral` (default), `destructive`", unavailable: null },
    { setting: "Pending", values: "On, off (default)", unavailable: null },
    { setting: "Clear key", values: "Any `aria-keyshortcuts` value, or none", unavailable: null },
    {
      setting: "Announcement",
      values: 'The count (default), your text, or `""`',
      unavailable: null,
    },
  ],
  anatomy: {
    Drawing: SelectionBarAnatomy,
    parts: [
      {
        name: "Container",
        details: [
          { label: "Height", value: "42px", from: null },
          { label: "Dividers", value: "1px by 16px", from: "w-px h-4" },
          { label: "Padding", value: "4px", from: "p-1" },
          { label: "Gap between controls", value: "0px", from: "gap-run" },
          { label: "Radius", value: "10px", from: "rounded-lg" },
          { label: "Fill", value: "background", from: "bg-background" },
          { label: "Shadow", value: "popover", from: "shadow-popover" },
        ],
      },
      {
        name: "Count",
        details: [
          { label: "Text", value: "14px", from: "text-sm" },
          { label: "Side padding", value: "10px", from: "px-2.5" },
          { label: "Below 24rem", value: "number only", from: "@max-bar-abbreviate:sr-only" },
          { label: "Figures", value: "tabular", from: "tabular-nums" },
        ],
      },
      {
        name: "Actions",
        details: [
          { label: "Height", value: "32px", from: "h-8" },
          { label: "Side padding", value: "12px", from: "px-3" },
          { label: "Below 24rem", value: "8px", from: "@max-bar-abbreviate:px-2" },
          { label: "Overflow", value: "scrolls", from: "overflow-x-auto" },
        ],
      },
      {
        name: "Menu button",
        details: [
          { label: "Size", value: "32px", from: "size-8" },
          { label: "Icon", value: "16px", from: "[&_svg]:size-4" },
          { label: "Name", value: "Show actions", from: null },
        ],
      },
      {
        name: "Clear",
        details: [
          { label: "Color", value: "muted-foreground", from: "text-muted-foreground" },
          { label: "Key height", value: "20px", from: "h-5" },
          { label: "Key text", value: "10px", from: "text-micro" },
          { label: "Below 40rem", value: "cross", from: "@max-hide:inline-flex" },
        ],
      },
    ],
  },
  color: [
    { name: "Bar", container: "bg-background", label: "inherits", border: "border" },
    { name: "Divider", container: "bg-border", label: null, border: null },
    { name: "Clear", container: null, label: "text-muted-foreground", border: null },
    { name: "Clear key", container: "bg-background", label: "text-foreground", border: "border" },
    { name: "Menu", container: "bg-background", label: "inherits", border: "border" },
    { name: 'color="destructive"', container: null, label: "text-destructive", border: null },
  ],
  wideStates: true,
  states: selectionBarStates,
  measurements: {
    heading: "Part",
    columns: ["Height", "Touch height", "Side padding", "Width", "Radius"],
    rows: [
      {
        name: "Bar",
        cells: [
          { value: "42px", from: null },
          { value: "54px", from: null },
          { value: "4px", from: "p-1" },
          null,
          { value: "10px", from: "rounded-lg" },
        ],
      },
      {
        name: "Action",
        cells: [
          { value: "32px", from: "h-8" },
          { value: "44px", from: "pointer-coarse:h-hit-coarse" },
          { value: "12px", from: "px-3" },
          null,
          { value: "6px", from: "rounded-sm" },
        ],
      },
      {
        name: "Menu button",
        cells: [
          { value: "32px", from: "size-8" },
          { value: "44px", from: "pointer-coarse:size-hit-coarse" },
          null,
          { value: "32px", from: "size-8" },
          { value: "6px", from: "rounded-sm" },
        ],
      },
      {
        name: "Menu",
        cells: [
          null,
          null,
          { value: "4px", from: "p-1" },
          { value: "192px", from: "w-48" },
          { value: "10px", from: "rounded-lg" },
        ],
      },
      {
        name: "Menu item",
        cells: [
          { value: "32px", from: "min-h-8" },
          { value: "44px", from: "pointer-coarse:min-h-11" },
          { value: "8px", from: "px-2" },
          null,
          { value: "6px", from: "rounded-sm" },
        ],
      },
    ],
  },
}
