import { cardDocs } from "../../components/card/card.docs.ts"
import { type LockupDocs, requireSource } from "../../components/item-docs.ts"
import { switchDocs } from "../../components/switch/switch.docs.ts"
import { NotificationSettingsFailed } from "./notification-settings-failed.tsx"
import { NotificationSettingsLocked } from "./notification-settings-locked.tsx"

const sources = import.meta.glob<string>("./notification-settings-{failed,locked}.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const notificationSettingsDocs: LockupDocs = {
  kind: "lockup",
  usage: {
    imports: `import { Field } from "@base-ui/react/field"
import { Card, CardId, CardName, CardSubject } from "@/components/card"
import { Switch } from "@/components/switch"`,
    code: `<Card render={<section aria-label="Notifications for Quarterly access review" />}>
  <CardSubject>
    <CardId>REC-104</CardId>
    <CardName>Quarterly access review</CardName>
  </CardSubject>
  <fieldset>
    <legend>Email me when</legend>
    <Field.Root>
      <Field.Label className="flex min-h-row items-center justify-between gap-related">
        Someone comments
        <Switch checked={checked} pending={saving} onCheckedChange={save} />
      </Field.Label>
    </Field.Root>
  </fieldset>
  <p role="status" className="sr-only">{announcement}</p>
</Card>`,
    description:
      "Put the record first, then one heading the labels finish. Each label toggles its switch, which saves at once. Announce saving and saved in the status line.",
  },
  composition: {
    name: "Notification settings",
    item: null,
    children: [
      { ...cardDocs.composition, item: "card" },
      { ...switchDocs.composition, item: "switch" },
    ],
  },
  examples: [
    {
      name: "notification-settings-failed",
      title: "Failed save",
      description:
        "Use when a save fails: set it back, mark it invalid, and say what failed and how to retry.",
      Preview: NotificationSettingsFailed,
      source: requireSource(sources, "./notification-settings-failed.tsx"),
    },
    {
      name: "notification-settings-locked",
      title: "Locked setting",
      description: "Use when someone else turned a setting off: say who, under its label.",
      Preview: NotificationSettingsLocked,
      source: requireSource(sources, "./notification-settings-locked.tsx"),
    },
  ],
}
