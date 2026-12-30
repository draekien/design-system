import type { ToastType } from "@/components/toast.tsx"
import type { SourcedState, SourcedValue, Specification } from "../specification.ts"
import { ToastAnatomy } from "./toast-anatomy.specifications.tsx"
import { type ToastOptions, ToastStage } from "./toast-parts.specifications.tsx"

const failed: ToastOptions = {
  type: "error",
  title: "Couldn't archive REC-104",
  description: "The connection dropped.",
  actionProps: { children: "Try again" },
}

const rest: ReadonlyArray<ToastOptions> = [failed]

const stack: ReadonlyArray<ToastOptions> = [
  { type: "success", title: "Reminder sent for 3 invoices" },
  { type: "info", title: "Export started" },
  { type: "warning", title: "2 records weren't moved" },
]

const types: Readonly<Record<ToastType, { use: string; toasts: ReadonlyArray<ToastOptions> }>> = {
  info: {
    use: "For work that started and shows nowhere on the surface. A toast with no type draws this mark.",
    toasts: [{ type: "info", title: "Export started" }],
  },
  success: {
    use: "For work that finished.",
    toasts: [{ type: "success", title: "Reminder sent for 3 invoices" }],
  },
  warning: {
    use: "For work that finished in part.",
    toasts: [{ type: "warning", title: "2 records weren't moved" }],
  },
  error: {
    use: "For work that failed.",
    toasts: [{ type: "error", title: "Couldn't archive REC-104" }],
  },
}

function typeRow(type: ToastType) {
  const { use, toasts } = types[type]
  return {
    name: `type="${type}"`,
    use,
    Specimen: () => <ToastStage toasts={toasts} />,
  }
}

const focusedToast =
  "*:data-[slot=toast]:outline-2 *:data-[slot=toast]:outline-ring *:data-[slot=toast]:outline-offset-2"

const hoveredButtons = "[&_button]:bg-state-active [&_button]:text-foreground"

export const toastStates = [
  {
    name: "Rest",
    change: null,
    from: ["data-expanded:h-(--toast-height)"],
    Specimen: () => <ToastStage toasts={rest} />,
  },
  {
    name: "Stacked",
    change: "Up to two behind the newest, each 5% smaller and offset by 10px",
    from: ["var(--toast-index)*0.05", "--spacing(2.5)", "data-limited:opacity-0"],
    Specimen: () => <ToastStage toasts={stack} />,
  },
  {
    name: "Spread out",
    change: "On hover or focus, each at full height, 8px apart",
    from: ["var(--toast-index)*var(--spacing-related)", "data-expanded:h-(--toast-height)"],
    Specimen: () => <ToastStage toasts={stack} expanded />,
  },
  {
    name: "Focus",
    change: "2px outline, 2px outside",
    from: [
      "focus-visible:outline-2",
      "focus-visible:outline-ring",
      "focus-visible:outline-offset-2",
    ],
    Specimen: () => <ToastStage toasts={rest} className={focusedToast} />,
  },
  {
    name: "Button hover",
    change: "A tint on the action or Close button under the pointer",
    from: ["hover:bg-state-active", "hover:text-foreground"],
    Specimen: () => <ToastStage toasts={rest} className={hoveredButtons} />,
  },
] as const satisfies ReadonlyArray<SourcedState>

const width: SourcedValue = { value: "352px", from: "w-(--toaster-width)" }

const target: SourcedValue = { value: "24px", from: "h-hit-min" }

const radius: SourcedValue = { value: "6px", from: "rounded-sm" }

const medium: SourcedValue = { value: "500", from: "font-medium" }

const small: SourcedValue = { value: "12px", from: "text-label" }

export const toastSpecification: Specification = {
  colorColumn: "Part",
  colorParts: { container: "Fill", label: "Content", border: "Edge" },
  wideStates: true,
  variants: [
    {
      by: "Type",
      rows: [typeRow("info"), typeRow("success"), typeRow("warning"), typeRow("error")],
    },
  ],
  configurations: [
    {
      setting: "Position",
      values:
        "`top-start`, `top-center`, `top-end`, `bottom-start`, `bottom-center`, `bottom-end` (default)",
      unavailable: null,
    },
    { setting: "Description", values: "On, off", unavailable: null },
    { setting: "Action", values: "On, off; keep priority low", unavailable: null },
    {
      setting: "Timeout",
      values: "5000ms by default; `0` keeps the toast open",
      unavailable: null,
    },
    { setting: "Priority", values: "`low` (default), `high`", unavailable: null },
    { setting: "Limit", values: "3 by default; set on `ToastProvider`", unavailable: null },
  ],
  anatomy: {
    Drawing: ToastAnatomy,
    parts: [
      {
        name: "Container",
        details: [
          { label: "Width", ...width },
          { label: "Padding", value: "12px", from: "p-3" },
          { label: "Radius", value: "10px", from: "rounded-lg" },
          { label: "Fill", value: "popover", from: "bg-popover" },
          { label: "Shadow", value: "popover", from: "shadow-popover" },
        ],
      },
      {
        name: "Mark",
        details: [
          { label: "Size", value: "16px", from: "size-4" },
          { label: "Color", value: "muted-foreground", from: "text-muted-foreground" },
          { label: "Gap to title", value: "8px", from: "gap-x-related" },
        ],
      },
      {
        name: "Title",
        details: [
          { label: "Text", value: "14px", from: "text-sm" },
          { label: "Line height", value: "20px", from: "leading-5" },
          { label: "Weight", ...medium },
        ],
      },
      {
        name: "Description",
        details: [
          { label: "Text", ...small },
          { label: "Color", value: "muted-foreground", from: "text-muted-foreground" },
          { label: "Weight", value: "400", from: "font-normal" },
        ],
      },
      {
        name: "Action",
        details: [
          { label: "Height", ...target },
          { label: "Side padding", value: "8px", from: "px-2" },
          { label: "Text", value: "12px", from: "text-xs" },
          { label: "Fill", value: "foreground at 4%", from: "bg-foreground/4" },
        ],
      },
      {
        name: "Close",
        details: [
          { label: "Size", ...target },
          { label: "Icon", value: "16px", from: "size-4" },
          { label: "Radius", ...radius },
          { label: "Touch area", value: "44px", from: "pointer-coarse:after:-inset-hit-outset" },
        ],
      },
    ],
  },
  color: [
    {
      name: "Toast",
      container: "bg-popover",
      label: "text-popover-foreground",
      border: "ring-border",
    },
    {
      name: "Focused toast",
      container: "bg-popover",
      label: "text-popover-foreground",
      border: "focus-visible:outline-ring",
    },
    { name: "Mark", container: null, label: "text-muted-foreground", border: null },
    { name: "Description", container: null, label: "text-muted-foreground", border: null },
    { name: "Action", container: "bg-foreground/4", label: "text-foreground", border: null },
    { name: "Close", container: null, label: "text-muted-foreground", border: null },
    {
      name: "Hovered button",
      container: "hover:bg-state-active",
      label: "hover:text-foreground",
      border: null,
    },
  ],
  states: toastStates,
  measurements: {
    heading: "Part",
    columns: ["Width", "Height", "Padding", "Radius", "Text size", "Weight"],
    rows: [
      {
        name: "Toast",
        cells: [
          width,
          null,
          { value: "12px", from: "p-3" },
          { value: "10px", from: "rounded-lg" },
          null,
          null,
        ],
      },
      {
        name: "Title",
        cells: [
          null,
          { value: "20px", from: "leading-5" },
          null,
          null,
          { value: "14px", from: "text-sm" },
          medium,
        ],
      },
      {
        name: "Description",
        cells: [null, null, null, null, small, { value: "400", from: "font-normal" }],
      },
      {
        name: "Action",
        cells: [
          null,
          target,
          { value: "8px", from: "px-2" },
          radius,
          { value: "12px", from: "text-xs" },
          medium,
        ],
      },
      {
        name: "Close",
        cells: [{ value: "24px", from: "min-w-hit-min" }, target, null, radius, null, null],
      },
    ],
  },
}
