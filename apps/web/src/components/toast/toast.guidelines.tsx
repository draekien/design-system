import type * as React from "react"
import { Switch } from "@/components/switch.tsx"
import type { Guidelines } from "../guideline.ts"
import { type ToastOptions, ToastStage } from "./toast-parts.specifications.tsx"

function drawn(toasts: ReadonlyArray<ToastOptions>, expanded = false): () => React.ReactElement {
  return () => <ToastStage toasts={toasts} expanded={expanded} />
}

function afterSwitch(checked: boolean, toast: ToastOptions): () => React.ReactElement {
  const toasts = [toast]
  return () => (
    <div className="flex w-full flex-col items-center gap-section">
      <span className="flex items-center gap-related">
        Email reminders
        <Switch aria-label="Email reminders" checked={checked} />
      </span>
      <ToastStage toasts={toasts} />
    </div>
  )
}

const retry = { children: "Try again" }

const failed: ToastOptions = {
  type: "error",
  title: "Couldn't archive REC-104",
  description: "The connection dropped.",
  actionProps: retry,
}

export const toastGuidelines: Guidelines = [
  {
    id: "when-to-use",
    title: "When to use",
    body: "Use a toast when the result of an action leaves nothing on the surface it started from. Where the surface shows the result, state it there.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "When a failed save sets a control back, say what failed in a toast.",
        Specimen: afterSwitch(false, {
          type: "error",
          title: "Couldn't turn on reminders",
          description: "The connection dropped.",
          actionProps: retry,
        }),
      },
      {
        verdict: "dont",
        caption: "The switch already reads On, so this toast repeats it.",
        Specimen: afterSwitch(true, { type: "success", title: "Email reminders turned on" }),
      },
      {
        verdict: "dont",
        caption: "A question in a toast is easy to miss. Ask it in a dialog.",
        Specimen: drawn([
          { type: "warning", title: "Delete draft INV-2039?", actionProps: { children: "Delete" } },
        ]),
      },
    ],
  },
  {
    id: "words",
    title: "Words",
    body: "The title says what happened and to which records. An error's description says why, when that is known.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Name what failed and why, so the person knows what to redo.",
        Specimen: drawn([failed]),
      },
      {
        verdict: "dont",
        caption: "Something went wrong leaves the person to work out what was lost.",
        Specimen: drawn([
          {
            type: "error",
            title: "Error",
            description: "Something went wrong.",
            actionProps: retry,
          },
        ]),
      },
      {
        verdict: "do",
        caption: "Say what changed and how many.",
        Specimen: drawn([{ type: "success", title: "Reminder sent for 3 invoices" }]),
      },
      {
        verdict: "dont",
        caption: "Success and Done do not say which action finished.",
        Specimen: drawn([{ type: "success", title: "Success", description: "Done." }]),
      },
    ],
  },
  {
    id: "type",
    title: "Type",
    body: "The type shows as the shape of the mark, never as a color.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Use warning when only some of the work was done.",
        Specimen: drawn([
          {
            type: "warning",
            title: "2 records weren't moved",
            description: "They're locked by Mira Okafor.",
          },
        ]),
      },
      {
        verdict: "dont",
        caption: "A check mark on a failure reads as done before the words are read.",
        Specimen: drawn([
          {
            type: "success",
            title: "2 records weren't moved",
            description: "They're locked by Mira Okafor.",
          },
        ]),
      },
    ],
  },
  {
    id: "action",
    title: "Action",
    body: "Offer the fix as the one action, and keep that toast open with timeout: 0.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Offer to run the failed action again from the toast.",
        Specimen: drawn([
          {
            type: "error",
            title: "Couldn't send INV-2041",
            description: "The connection dropped.",
            actionProps: retry,
          },
        ]),
      },
      {
        verdict: "dont",
        caption: "OK does what Close already does and fixes nothing.",
        Specimen: drawn([
          {
            type: "error",
            title: "Couldn't send INV-2041",
            description: "The connection dropped.",
            actionProps: { children: "OK" },
          },
        ]),
      },
    ],
  },
  {
    id: "count",
    title: "How many",
    body: "Send one toast for one action. The stack shows three by default.",
    options: [],
    examples: [
      {
        verdict: "do",
        caption: "Count the records in one toast.",
        Specimen: drawn([{ type: "success", title: "3 records archived" }]),
      },
      {
        verdict: "dont",
        caption: "One toast for each record fills the stack and pushes older messages out.",
        Specimen: drawn(
          [
            { type: "success", title: "REC-104 archived" },
            { type: "success", title: "REC-105 archived" },
            { type: "success", title: "REC-106 archived" },
          ],
          true
        ),
      },
    ],
  },
]
