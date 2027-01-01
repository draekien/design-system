import type * as React from "react"
import { TabsCount, TabsTab } from "@/components/tabs.tsx"

import { AnatomyPart } from "../../playground/anatomy.tsx"
import { forcedInsetFocus } from "../forced-focus.ts"
import { drawSettledDisk, pressedNearEnd } from "../forced-press.ts"
import { px, type SourcedState, type Specification } from "../specification.ts"
import { FileIcon, InvoiceIcon, SettingsIcon } from "./tabs-icons.specifications.tsx"
import { Pair, Strip } from "./tabs-parts.specifications.tsx"

function TabsAnatomy(): React.ReactElement {
  return (
    <Strip listClassName="data-[orientation=horizontal]:overflow-visible">
      <TabsTab value="invoices" nativeButton={false} render={<div />}>
        <InvoiceIcon />
        Invoices
        <AnatomyPart n={1} side="up">
          <TabsCount>12</TabsCount>
        </AnatomyPart>
      </TabsTab>
      <AnatomyPart n={2} side="down" className="ms-3 h-auto sm:h-auto">
        <TabsTab value="files">Files</TabsTab>
      </AnatomyPart>
      <AnatomyPart n={3} side="up" className="ms-3 h-auto sm:h-auto">
        <TabsTab value="settings" label="Settings">
          <SettingsIcon />
        </TabsTab>
      </AnatomyPart>
    </Strip>
  )
}

const hovered = "text-foreground before:opacity-100"

export const tabsStates = [
  {
    name: "Rest",
    change: "The open tab has a fill and an accent bar; a closed one has muted text",
    from: ["text-muted-foreground", "data-active:text-foreground"],
    Specimen: () => <Pair />,
  },
  {
    name: "Hover",
    change: "A closed tab takes the open tab's text color on a 4% tint",
    from: ["hover:text-foreground"],
    Specimen: () => <Pair closed={{ className: hovered }} />,
  },
  {
    name: "Pressed",
    change: "A closed tab takes Button's inset shadow and disk; an open tab takes neither",
    from: ["data-pressed:text-foreground"],
    Specimen: () => (
      <Pair
        closed={{
          ref: drawSettledDisk,
          "data-pressed": "",
          style: pressedNearEnd,
          className: hovered,
        }}
      />
    ),
  },
  {
    name: "Focus",
    change: "2px outline, inside the tab so a scrolling list does not cut it off",
    from: [
      "focus-visible:outline-2",
      "focus-visible:-outline-offset-2",
      "focus-visible:outline-ring",
    ],
    Specimen: () => <Pair open={{ className: forcedInsetFocus }} />,
  },
  {
    name: "Disabled",
    change: "Contents at 50% opacity; takes focus with a full-strength ring and does not open",
    from: ["data-disabled:text-muted-foreground/50", "data-disabled:cursor-not-allowed"],
    Specimen: () => <Pair closed={{ disabled: true }} />,
  },
] as const satisfies ReadonlyArray<SourcedState>

export const tabsSpecification: Specification = {
  configurations: [
    { setting: "Orientation", values: "`horizontal` (default), `vertical`", unavailable: null },
    { setting: "Track", values: "On (default), off with `track={false}`", unavailable: null },
    {
      setting: "Arrow keys",
      values: "Open each tab (default), or only move with `activateOnFocus={false}`",
      unavailable: "TabsNav",
    },
    { setting: "Surface behind the edge fade", values: "`--tabs-surface`", unavailable: null },
  ],
  variants: [
    {
      by: "Contents",
      rows: [
        {
          name: "Text",
          use: "Views a short word names",
          Specimen: () => (
            <Strip>
              <TabsTab value="invoices">Invoices</TabsTab>
              <TabsTab value="files">Files</TabsTab>
            </Strip>
          ),
        },
        {
          name: "Icon and text",
          use: "Views people look for by a symbol they already know",
          Specimen: () => (
            <Strip>
              <TabsTab value="invoices">
                <InvoiceIcon /> Invoices
              </TabsTab>
              <TabsTab value="files">
                <FileIcon /> Files
              </TabsTab>
            </Strip>
          ),
        },
        {
          name: "Icon, text and count",
          use: "The same, where how many is worth knowing before opening",
          Specimen: () => (
            <Strip>
              <TabsTab value="invoices">
                <InvoiceIcon /> Invoices <TabsCount>12</TabsCount>
              </TabsTab>
              <TabsTab value="files">
                <FileIcon /> Files <TabsCount>3</TabsCount>
              </TabsTab>
            </Strip>
          ),
        },
        {
          name: "Text and count",
          use: "Lists, where how many is worth knowing before opening",
          Specimen: () => (
            <Strip>
              <TabsTab value="invoices">
                Invoices <TabsCount>12</TabsCount>
              </TabsTab>
              <TabsTab value="files">
                Files <TabsCount>3</TabsCount>
              </TabsTab>
            </Strip>
          ),
        },
        {
          name: "Icon only",
          use: "Little width, and symbols people already know; a tooltip names each",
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
      by: "Orientation",
      rows: [
        { name: "horizontal", use: "Up to about six short tabs", Specimen: () => <Pair /> },
        {
          name: "vertical",
          use: "More tabs, or longer text, where the page is wide enough",
          Specimen: () => <Pair orientation="vertical" />,
        },
      ],
    },
  ],
  anatomy: {
    Drawing: TabsAnatomy,
    parts: [
      {
        name: "Count",
        details: [
          { label: "Weight", value: "400", from: "font-normal" },
          { label: "From the label", value: "12px", from: null },
          { label: "Digits", value: "equal width", from: "tabular-nums" },
        ],
      },
      {
        name: "Tab",
        details: [
          { label: "Height", value: "32px", from: "min-h-8" },
          { label: "Side padding", value: "12px", from: "px-3" },
          {
            label: "Padding before an icon",
            value: "10px",
            from: "has-data-[icon=inline-start]:ps-2.5",
          },
          { label: "Radius", value: "6px", from: "rounded-sm" },
          { label: "Text", value: "14px, 500", from: "text-body font-medium" },
          { label: "Between tabs", value: "0", from: "gap-run" },
          { label: "Bar", value: "3px, 4px from the fill", from: null },
        ],
      },
      {
        name: "Icon-only tab",
        details: [
          { label: "Width", value: "32px", from: "w-8" },
          { label: "Icon", value: "16px", from: "[&_svg]:size-4" },
        ],
      },
    ],
  },
  colorParts: { container: "Fill", label: "Text and icon", border: "Bar" },
  color: [
    { name: "Closed", container: null, label: "text-muted-foreground", border: null },
    {
      name: "Open",
      container: "bg-secondary",
      label: "data-active:text-foreground",
      border: "bg-ring",
    },
  ],
  states: tabsStates,
  measurements: {
    heading: "Pointer",
    columns: ["Tab height", "Icon-only width", "Side padding"],
    rows: [
      { name: "Mouse", cells: [px(32, "min-h-8"), px(32, "w-8"), px(12, "px-3")] },
      {
        name: "Touch",
        cells: [
          px(44, "pointer-coarse:min-h-hit-coarse"),
          px(44, "pointer-coarse:w-hit-coarse"),
          px(12, "px-3"),
        ],
      },
    ],
  },
}
