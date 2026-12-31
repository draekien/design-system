import { type LockupDocs, requireSource } from "../../item-docs/item-docs.ts"
import { NotificationSettingsFailed } from "./notification-settings.failed.example.tsx"
import { NotificationSettingsLocked } from "./notification-settings.locked.example.tsx"

const sources = import.meta.glob<string>("./notification-settings.{failed,locked}.example.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const notificationSettingsDocs: LockupDocs = {
  kind: "lockup",
  usage: {
    imports: `import { Field } from "@base-ui/react/field"
import { Card, CardId, CardName, CardSubject } from "@/components/card"
import { Switch } from "@/components/switch"
import { ToastProvider, Toast, useToastManager } from "@/components/toast"`,
    code: `<ToastProvider>
  <Card render={<section aria-label="Notifications for Quarterly access review" />}>
    <CardSubject>
      <CardId>REC-104</CardId>
      <CardName>Quarterly access review</CardName>
    </CardSubject>
    <fieldset>
      <legend>Email me when</legend>
      <Field.Root>
        <Field.Label className="flex min-h-row cursor-pointer items-center justify-between gap-related">
          Someone comments
          <Switch checked={checked} pending={saving} onCheckedChange={save} />
        </Field.Label>
      </Field.Root>
      <Field.Root disabled>
        <Field.Label className="flex min-h-row cursor-not-allowed items-center justify-between gap-related">
          It's deleted
          <Switch checked={false} />
        </Field.Label>
        <Field.Description>Your admin turned this off for the workspace.</Field.Description>
      </Field.Root>
      <p role="status" className="sr-only">{announcement}</p>
    </fieldset>
  </Card>
  <Toast />
</ToastProvider>

// In a component rendered inside ToastProvider:
const toasts = useToastManager()
// On every save: close this setting's earlier error toast
toasts.close("save-comments")
// On a failed save: set checked back, then
toasts.add({
  id: "save-comments",
  type: "error",
  title: "Couldn't turn on emails for REC-104 when someone comments",
  description: "The connection dropped.",
  timeout: 0,
  actionProps: { children: "Try again", onClick: retry },
})`,
    description:
      "Put the record first, then one heading the labels finish. Each label toggles its switch, which saves at once. Announce saving and the saved value in the status line; on failure set the switch back and add an error toast with Try again.",
  },
  composition: {
    name: "ToastProvider",
    item: "toast",
    children: [
      {
        name: "Card",
        item: "card",
        children: [
          {
            name: "CardSubject",
            item: "card",
            children: [
              { name: "CardId", item: "card", children: [] },
              { name: "CardName", item: "card", children: [] },
            ],
          },
          {
            name: "fieldset",
            item: null,
            children: [
              { name: "legend", item: null, children: [] },
              {
                name: "Field.Root",
                item: null,
                children: [
                  {
                    name: "Field.Label",
                    item: null,
                    children: [{ name: "Switch", item: "switch", children: [] }],
                  },
                  { name: "Field.Description", item: null, children: [] },
                ],
              },
              { name: "CardMissing", item: "card", children: [] },
              { name: "status line", item: null, children: [] },
            ],
          },
          {
            name: "note",
            item: null,
            children: [{ name: "EntityChip", item: "entity", children: [] }],
          },
        ],
      },
      { name: "Toast", item: "toast", children: [] },
    ],
  },
  examples: [
    {
      name: "notification-settings-failed",
      title: "Failed save",
      description:
        "Use when a save fails: set the switch back and add an error toast with Try again.",
      Preview: NotificationSettingsFailed,
      source: requireSource(sources, "./notification-settings.failed.example.tsx"),
    },
    {
      name: "notification-settings-locked",
      title: "Locked setting",
      description: "Use when someone else turned a setting off: say who, under its label.",
      Preview: NotificationSettingsLocked,
      source: requireSource(sources, "./notification-settings.locked.example.tsx"),
    },
  ],
}
