import type { Switch as BaseSwitch } from "@base-ui/react/switch"
import type { Switch } from "@/components/switch.tsx"
import { type ApiTable, type ComponentDocs, requireSource } from "../item-docs.ts"
import { SwitchFailed } from "./switch.failed.example.tsx"
import { SwitchSetting } from "./switch.setting.example.tsx"
import { SwitchStates } from "./switch.states.example.tsx"

export const switchSources = import.meta.glob<string>(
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

export const switchDocs: ComponentDocs = {
  kind: "component",
  summary: [
    { term: "Saves on press", detail: "for one setting that is on or off, with no Save button" },
    { term: "State", detail: "On or Off beside a 28px track" },
    { term: "Pending", detail: "draws a spinner, is announced as busy and ignores presses" },
    { term: "Locked", detail: "disabled dims the switch; read-only draws a lock and keeps focus" },
    { term: "Name", detail: "none built in; add a Field.Label, a label or aria-label" },
    { term: "Target size", detail: "a 24px high hit area, 44px on a touch screen" },
  ],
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
      "Use for a setting that saves when pressed. The label says what turning it on does. Pass pending while saving, and announce saving in a polite live region. On failure, set it back and add an error toast with Try again. Never use one in a table.",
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
      source: requireSource(switchSources, "./switch.setting.example.tsx"),
    },
    {
      name: "switch-failed",
      title: "Failed save",
      description:
        "Use when a save fails: set the switch back and add an error toast with Try again.",
      Preview: SwitchFailed,
      source: requireSource(switchSources, "./switch.failed.example.tsx"),
    },
    {
      name: "switch-states",
      title: "States",
      description: "Use to see which state to set while a setting saves or cannot change.",
      Preview: SwitchStates,
      source: requireSource(switchSources, "./switch.states.example.tsx"),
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
