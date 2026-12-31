import { type LibDocs, requireSource } from "../item-docs.ts"
import { kbdSources } from "../kbd/kbd.docs.ts"
import { KbdPress } from "../kbd/kbd.press.example.tsx"

export const useKeyPressDocs: LibDocs = {
  kind: "lib",
  usage: {
    imports: `import { useKeyPress } from "@/hooks/use-key-press"`,
    code: `const save = useKeyPress({ hold: ["Control"], keys: ["S"] })

<KbdGroup {...save.groupProps}>
  <Kbd {...save.keyProps("Control")}>Ctrl</Kbd>
  <Kbd {...save.keyProps("S")}>S</Kbd>
</KbdGroup>`,
    description:
      "Write keys as aria-keyshortcuts names. Keys in hold stay down while every one of keys is pressed, in any order. Call celebrate after the action succeeds.",
  },
  examples: [
    {
      name: "use-key-press-chord",
      title: "Held modifier",
      description: "Hold Ctrl and press K and C to see the caps follow the keyboard.",
      Preview: KbdPress,
      source: requireSource(kbdSources, "./kbd.press.example.tsx"),
    },
  ],
  api: [
    {
      kind: "function",
      name: "useKeyPress",
      signature: `useKeyPress({ keys, hold?, onMatch? }): { groupProps, keyProps, celebrate }`,
      description: `Listens on the window, ignores characters typed in a field, and releases every key when the window loses focus.`,
    },
  ],
}
