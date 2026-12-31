import type { Toast as BaseToast } from "@base-ui/react/toast"
import type { Toast, ToastProvider } from "@/components/toast.tsx"
import { type ApiTable, type ComponentDocs, requireSource } from "../item-docs.ts"
import { ToastAction } from "./toast.action.example.tsx"
import { ToastPlacement } from "./toast.placement.example.tsx"

export const toastSources = import.meta.glob<string>(
  [
    "./*.tsx",
    "!./*.test.tsx",
    "!./*.specifications.tsx",
    "!./*.guidelines.tsx",
    "!./*.accessibility.tsx",
  ],
  {
    query: "?raw",
    import: "default",
    eager: true,
  }
)

export const toastDocs: ComponentDocs = {
  kind: "component",
  summary: [
    { term: "Four types", detail: "info, success, warning and error, each with its own mark" },
    { term: "Six positions", detail: "a corner or the center of an edge; bottom-end by default" },
    { term: "Content", detail: "a title, an optional description and one action, and Close" },
    { term: "Stack", detail: "three by default, newest in front, spread out on hover or focus" },
    { term: "Timing", detail: "closes after 5 seconds; timeout: 0 keeps it open" },
    { term: "Keyboard", detail: "F6 moves to the stack and Esc closes the focused toast" },
  ],
  usage: {
    imports: `import { ToastProvider, Toast, useToastManager } from "@/components/toast"`,
    code: `<ToastProvider>
  <App />
  <Toast position="bottom-end" />
</ToastProvider>

const toasts = useToastManager()
toasts.add({
  type: "error",
  title: "Couldn't turn on emails when someone comments",
  description: "The connection dropped.",
  timeout: 0,
  actionProps: { children: "Try again", onClick: retry },
})`,
    description:
      "Use only for a result that leaves nothing on the surface the action started from, such as a failed save that sets a control back. An error says what failed, then why, and offers the fix as its action.",
  },
  composition: {
    name: "ToastProvider",
    item: null,
    children: [{ name: "Toast", item: null, children: [] }],
  },
  examples: [
    {
      name: "toast-action",
      title: "Error with an action",
      description: "Use when the caller can fix the failure: keep the toast open and name the fix.",
      Preview: ToastAction,
      source: requireSource(toastSources, "./toast.action.example.tsx"),
    },
    {
      name: "toast-placement",
      title: "Position",
      description: "Use to place the stack where it covers nothing the caller needs.",
      Preview: ToastPlacement,
      source: requireSource(toastSources, "./toast.placement.example.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "ToastProvider",
      spreads: {
        label: "Base UI Toast.Provider",
        href: "https://base-ui.com/react/components/toast#provider",
      },
      props: {} satisfies ApiTable<typeof ToastProvider, typeof BaseToast.Provider>,
    },
    {
      kind: "part",
      name: "Toast",
      spreads: {
        label: "Base UI Toast.Viewport",
        href: "https://base-ui.com/react/components/toast#viewport",
      },
      props: {
        position: {
          type: '"top-start" | "top-center" | "top-end" | "bottom-start" | "bottom-center" | "bottom-end"',
          required: false,
          default: '"bottom-end"',
        },
      } satisfies ApiTable<typeof Toast, typeof BaseToast.Viewport>,
    },
  ],
}
