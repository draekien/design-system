import type * as React from "react"
import type { Accessibility } from "../accessibility.ts"
import { type ToastOptions, ToastStage } from "./toast-parts.specifications.tsx"

function drawn(toast: ToastOptions, label?: string): () => React.ReactElement {
  const toasts = [toast]
  return () => (
    <div className="w-72 max-w-full">
      <ToastStage toasts={toasts} expanded aria-label={label} />
    </div>
  )
}

export const toastAccessibility: Accessibility = {
  cases: [
    "Hear the result of an action without moving focus",
    "Move to a toast and run its action",
    "Close a toast and carry on where you were",
    "Keep a message open long enough to read it",
  ],
  topics: [
    {
      title: "Color contrast",
      body: "Text needs 4.5:1 against the toast; the mark and the focus ring need 3:1. Measured on the default theme.",
      examples: [
        {
          Specimen: drawn({
            type: "info",
            title: "Export started",
            description: "You'll get an email.",
          }),
          text: null,
          measures: [
            { term: "Label", foreground: "popover-foreground", background: "popover" },
            { term: "Text", foreground: "muted-foreground", background: "popover" },
            { term: "Mark", foreground: "muted-foreground", background: "popover" },
            { term: "Ring", foreground: "ring", background: "background" },
          ],
        },
      ],
    },
    {
      title: "Announcements",
      body: "The stack is a polite live region, so a new toast is read without taking focus. A high priority toast is read at once as an alert, but stays hidden in the stack until focus moves there. Keep a toast with an action at low priority.",
      examples: [],
    },
    {
      title: "Time to read",
      body: "A toast closes after 5 seconds unless timeout is 0. The timer pauses while the stack is hovered or focused, or while the window does not have focus. Give an error or an action timeout: 0.",
      examples: [],
    },
    {
      title: "Reaching Close",
      body: "A screen reader does not list Close until the stack is hovered or focused. Press F6 to reach it.",
      examples: [],
    },
    {
      title: "Target size",
      body: "The action and Close are at least 24px high. On a touch screen their hit areas are 44px.",
      examples: [],
    },
    {
      title: "Reduced motion",
      body: "A toast fades in and out without moving.",
      examples: [],
    },
  ],
  keyboard: {
    keys: [
      { keys: "F6", action: "Move focus to the toast stack" },
      { keys: "Tab", action: "Move to the next toast, action or Close button" },
      {
        keys: "Shift + Tab",
        action: "Move back; from the first toast or the stack, return to where focus was",
      },
      { keys: "Enter or Space", action: "Run the action or Close" },
      { keys: "Esc", action: "Close the toast that holds focus" },
    ],
    notes: [
      "F6 works only while a toast is open.",
      "With Close focused, the first Esc hides its tooltip and the next closes the toast.",
      "When a toast closes, focus moves to the next one, or back to where it was.",
    ],
  },
  labelling: {
    body: "A toast is a dialog named by its title and described by its description. The stack is a region named Notifications; pass aria-label to Toast to rename it. The mark is hidden, so the title says what happened.",
    examples: [
      {
        role: "dialog",
        name: "Couldn't archive REC-104",
        Specimen: drawn({
          type: "error",
          title: "Couldn't archive REC-104",
          description: "The connection dropped.",
        }),
      },
      {
        role: "button",
        name: "Try again",
        Specimen: drawn({
          type: "error",
          title: "Couldn't send INV-2041",
          actionProps: { children: "Try again" },
        }),
      },
      {
        role: "button",
        name: "Close",
        Specimen: drawn({ type: "success", title: "Reminder sent for 3 invoices" }),
      },
      {
        role: "region",
        name: "Invoice notifications",
        Specimen: drawn({ type: "info", title: "Export started" }, "Invoice notifications"),
      },
    ],
  },
}
