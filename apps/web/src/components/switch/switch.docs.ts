import type { Switch as BaseSwitch } from "@base-ui/react/switch"
import type { Switch } from "@/components/switch.tsx"
import { type ApiTable, type ComponentDocs, requireSource } from "../item-docs.ts"
import { SwitchFailed } from "./switch-failed.tsx"
import { SwitchSetting } from "./switch-setting.tsx"
import { SwitchStates } from "./switch-states.tsx"

export const switchSources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const switchDocs: ComponentDocs = {
  kind: "component",
  usage: {
    imports: `import { Field } from "@base-ui/react/field"
import { Switch } from "@/components/switch"`,
    code: `<Field.Root>
  <Field.Label>
    Email me when a record is assigned to me
    <Switch checked={checked} pending={saving} onCheckedChange={save} />
  </Field.Label>
</Field.Root>`,
    description:
      "Use for a setting that saves when pressed. The label says what turning it on does. Pass pending while saving; on failure, set it back and show a Field.Error. Announce both in a polite live region. Never use one in a table.",
  },
  composition: {
    name: "Switch",
    item: null,
    children: [],
  },
  examples: [
    {
      name: "switch-setting",
      title: "Setting",
      description: "Use for a list of settings, with a reason under any the reader cannot change.",
      Preview: SwitchSetting,
      source: requireSource(switchSources, "./switch-setting.tsx"),
    },
    {
      name: "switch-failed",
      title: "Failed save",
      description:
        "Use when a save fails: set the switch back, mark it invalid, and say what failed and how to retry.",
      Preview: SwitchFailed,
      source: requireSource(switchSources, "./switch-failed.tsx"),
    },
    {
      name: "switch-states",
      title: "States",
      description:
        "Use to choose between on, off, saving, not saved, disabled and read-only states.",
      Preview: SwitchStates,
      source: requireSource(switchSources, "./switch-states.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "Switch",
      spreads: {
        label: "Base UI Switch",
        href: "https://base-ui.com/react/components/switch#api-reference",
      },
      props: {
        pending: {
          type: "boolean",
          required: false,
          default: "false",
        },
      } satisfies ApiTable<typeof Switch, typeof BaseSwitch.Root>,
    },
  ],
}
