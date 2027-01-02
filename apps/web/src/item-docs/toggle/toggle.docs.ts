import type { Toggle as BaseToggle } from "@base-ui/react/toggle"
import type { Toggle, ToggleLabel, ToggleMedia } from "@/components/toggle.tsx"
import { type ApiTable, type ComponentDocs, requireSource } from "../item-docs.ts"
import { ToggleStates } from "./toggle.states.example.tsx"
import { ToggleToolbar } from "./toggle.toolbar.example.tsx"

export const toggleSources = import.meta.glob<string>("./*.example.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const toggleDocs: ComponentDocs = {
  kind: "component",
  summary: [
    { term: "Stays on or off", detail: "for a toolbar action, a behaviour or a setting" },
    { term: "Two variants", detail: "outline (the default) and ghost" },
    { term: "Two sizes", detail: "sm and md (the default); an icon alone is square" },
    { term: "On", detail: "a tint and an inner shadow; outline also darkens its edge" },
    { term: "Name", detail: "the same on and off; an icon alone takes an aria-label" },
  ],
  usage: {
    imports: `import { Toggle, ToggleLabel, ToggleMedia } from "@/components/toggle"`,
    code: `<Toggle pressed={wrapLines} onPressedChange={setWrapLines}>
  Wrap lines
</Toggle>`,
    description:
      "Use for a behaviour or setting, never to change which content a view shows. Keep its name the same in both states. Put an icon in ToggleMedia, text in ToggleLabel, and give an icon alone a Tooltip. Use a Switch for a setting that saves when pressed.",
  },
  composition: {
    name: "Toggle",
    item: null,
    children: [
      { name: "ToggleMedia", item: null, children: [] },
      { name: "ToggleLabel", item: null, children: [] },
    ],
  },
  examples: [
    {
      name: "toggle-toolbar",
      title: "Formatting actions",
      description: "Use ghost icon toggles with tooltips for formatting actions in a toolbar.",
      Preview: ToggleToolbar,
      source: requireSource(toggleSources, "./toggle.toolbar.example.tsx"),
    },
    {
      name: "toggle-states",
      title: "States and sizes",
      description: "Use to pick a variant and size and to see each state.",
      Preview: ToggleStates,
      source: requireSource(toggleSources, "./toggle.states.example.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "Toggle",
      spreads: {
        label: "Base UI Toggle",
        href: "https://base-ui.com/react/components/toggle#api-reference",
      },
      props: {
        variant: {
          type: '"outline" | "ghost"',
          required: false,
          default: '"outline"',
        },
        size: {
          type: '"sm" | "md"',
          required: false,
          default: '"md"',
        },
        className: {
          type: "string",
          required: false,
          default: null,
        },
      } satisfies ApiTable<typeof Toggle, typeof BaseToggle>,
    },
    {
      kind: "part",
      name: "ToggleMedia",
      spreads: { label: "<span>", href: null },
      props: {
        render: { type: "ReactElement | function", required: false, default: null },
      } satisfies ApiTable<typeof ToggleMedia, "span">,
    },
    {
      kind: "part",
      name: "ToggleLabel",
      spreads: { label: "<span>", href: null },
      props: {
        render: { type: "ReactElement | function", required: false, default: null },
      } satisfies ApiTable<typeof ToggleLabel, "span">,
    },
  ],
}
