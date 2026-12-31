import type { Kbd, KbdGroup } from "@/components/kbd.tsx"
import { type ApiTable, type ComponentDocs, renderProp, requireSource } from "../item-docs.ts"
import { KbdKeys } from "./kbd.keys.example.tsx"
import { KbdNested } from "./kbd.nested.example.tsx"
import { KbdPress } from "./kbd.press.example.tsx"

export const kbdSources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const kbdDocs: ComponentDocs = {
  kind: "component",
  summary: [
    { term: "Keys", detail: "one cap for a key, one segmented cap for keys pressed together" },
    {
      term: "Symbols",
      detail: "⌘ ⇧ ⌥ ↵ ↑ ↓ drawn at the height of a capital letter, and ⌃ ← → at that width",
    },
    { term: "Pressed", detail: "add useKeyPress to press the caps while their keys are held" },
    { term: "Not a control", detail: "it shows a key and does nothing when clicked" },
  ],
  usage: {
    imports: `import { Kbd, KbdCommand, KbdGroup } from "@/components/kbd"`,
    code: `<KbdGroup>
  <Kbd label="Command">
    <KbdCommand />
  </Kbd>
  <Kbd>K</Kbd>
</KbdGroup>`,
    description:
      "Put keys pressed together in one KbdGroup, without a plus sign. Give a Kbd holding a symbol a label naming the key.",
  },
  composition: {
    name: "KbdGroup",
    item: null,
    children: [{ name: "Kbd", item: null, children: [] }],
  },
  examples: [
    {
      name: "kbd-keys",
      title: "Keys",
      description: "Use one Kbd for a key and a KbdGroup for keys pressed together.",
      Preview: KbdKeys,
      source: requireSource(kbdSources, "./kbd.keys.example.tsx"),
    },
    {
      name: "kbd-nested",
      title: "Separate shortcuts",
      description: "Put groups and keys in an outer KbdGroup to space separate shortcuts apart.",
      Preview: KbdNested,
      source: requireSource(kbdSources, "./kbd.nested.example.tsx"),
    },
    {
      name: "kbd-press",
      title: "Pressed",
      description: "Hold Ctrl, then press K and C in either order, together or one at a time.",
      Preview: KbdPress,
      source: requireSource(kbdSources, "./kbd.press.example.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "Kbd",
      spreads: { label: "<kbd>", href: null },
      props: {
        label: { type: "string", required: false, default: null },
        render: renderProp,
      } satisfies ApiTable<typeof Kbd, "kbd">,
    },
    {
      kind: "part",
      name: "KbdGroup",
      spreads: { label: "<kbd>", href: null },
      props: {
        render: renderProp,
      } satisfies ApiTable<typeof KbdGroup, "kbd">,
    },
  ],
}
