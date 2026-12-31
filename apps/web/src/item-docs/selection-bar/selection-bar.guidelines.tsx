import { SelectionBarAction, SelectionBarMenuItem } from "@/components/selection-bar.tsx"
import type { Guidelines } from "../guideline.ts"
import {
  CoveredRecords,
  HoldToVoid,
  MenuOrder,
  SelectedRecords,
} from "./selection-bar-parts.guidelines.tsx"
import { DemoBar, MenuItems } from "./selection-bar-parts.specifications.tsx"

export const selectionBarGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Use a selection bar for actions on the records someone has selected. Put an action on one record on its row, and an action on the page in its header.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Give the bar actions that apply to every selected record.",
        Specimen: SelectedRecords,
      },
      {
        verdict: "dont",
        caption: "New invoice ignores the selection, so people expect it to act on the 3 records.",
        Specimen: () => (
          <DemoBar actions={<SelectionBarAction>New invoice</SelectionBarAction>} menu={false} />
        ),
      },
    ],
  },
  {
    id: "actions",
    title: "Actions",
    body: "Keep the one or two actions used most in the bar and put the rest in the menu. On a phone, keep one action in the bar.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Label each action with one verb and at most one noun.",
        Specimen: () => (
          <DemoBar actions={<SelectionBarAction>Send reminder</SelectionBarAction>} />
        ),
      },
      {
        verdict: "dont",
        caption: "A long label pushes the other actions out of view in a narrow bar.",
        Specimen: () => (
          <DemoBar
            className="max-w-72"
            actions={[
              <SelectionBarAction key="send">Send a payment reminder by email</SelectionBarAction>,
              <SelectionBarAction key="export">Export</SelectionBarAction>,
            ]}
          />
        ),
      },
      {
        verdict: "do",
        caption: "One action and the menu fit a phone without scrolling.",
        Specimen: () => (
          <DemoBar
            className="max-w-72"
            actions={<SelectionBarAction>Record payment</SelectionBarAction>}
          />
        ),
      },
      {
        verdict: "caution",
        caption: "A second action can scroll out of view on a phone.",
        Specimen: () => (
          <DemoBar
            className="max-w-72"
            actions={[
              <SelectionBarAction key="pay">Record payment</SelectionBarAction>,
              <SelectionBarAction key="send">Send reminder</SelectionBarAction>,
            ]}
          />
        ),
      },
    ],
  },
  {
    id: "destructive-actions",
    title: "Destructive actions",
    body: "Put destructive actions last in the menu, after a separator. Check intent before an action that cannot be undone.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "The separator and red text set the destructive action apart.",
        Specimen: () => <MenuOrder items={["Print", "Duplicate", "Void"]} divided />,
      },
      {
        verdict: "dont",
        caption: "A destructive action between safe ones is easy to press by mistake.",
        Specimen: () => <MenuOrder items={["Print", "Void", "Duplicate"]} divided={false} />,
      },
      {
        verdict: "do",
        caption: "Use press and hold when a bar action cannot be undone.",
        Specimen: HoldToVoid,
      },
      {
        verdict: "dont",
        caption: "Voiding on the first press gives no chance to check the selection.",
        Specimen: () => (
          <div className="flex w-full min-w-0 flex-col items-center gap-related">
            <DemoBar
              actions={<SelectionBarAction>Void invoices</SelectionBarAction>}
              menu={false}
            />
            <p className="text-muted-foreground">Voided 3 invoices</p>
          </div>
        ),
      },
    ],
  },
  {
    id: "running",
    title: "While an action runs",
    body: "Set pending on the bar and loading on the running action. Pass announcement to name the work, then the result.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "No second action can start on the same records, and Clear still works.",
        Specimen: () => (
          <DemoBar pending actions={<SelectionBarAction loading>Export</SelectionBarAction>} />
        ),
      },
      {
        verdict: "dont",
        caption: "Without pending, the menu can start a second action on the same records.",
        Specimen: () => (
          <div className="flex w-full min-w-0 flex-col items-end gap-related">
            <div className="rounded-lg border bg-background p-1 shadow-popover">
              <MenuItems>
                <SelectionBarMenuItem>Record payment</SelectionBarMenuItem>
                <SelectionBarMenuItem>Print</SelectionBarMenuItem>
              </MenuItems>
            </div>
            <DemoBar actions={<SelectionBarAction loading>Export</SelectionBarAction>} />
          </div>
        ),
      },
    ],
  },
  {
    id: "space",
    title: "Space for the bar",
    body: "The bar is fixed to the bottom of the viewport and covers what is under it. Leave space below your content while records are selected.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "With space below the list, the last record can scroll clear of the bar.",
        Specimen: () => <CoveredRecords spaced />,
      },
      {
        verdict: "dont",
        caption: "Without space, the bar hides the last records and nobody can reach them.",
        Specimen: () => <CoveredRecords spaced={false} />,
      },
    ],
  },
]
