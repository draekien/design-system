import type { Toggle as BaseToggle } from "@base-ui/react/toggle"
import type { Toggle } from "@/components/toggle.tsx"
import { type ApiTable, type ComponentDocs, requireSource } from "../item-docs.ts"
import { ToggleFilter } from "./toggle.filter.example.tsx"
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
    { term: "Stays on or off", detail: "for a toolbar action or a view choice" },
    { term: "Two variants", detail: "outline (the default) and ghost" },
    { term: "Four sizes", detail: "sm, md (the default), icon-sm and icon" },
    { term: "On", detail: "a tint and an inner shadow; outline also darkens its edge" },
    { term: "Name", detail: "the same on and off; an icon alone takes an aria-label" },
  ],
  usage: {
    imports: `import { Toggle } from "@/components/toggle"`,
    code: `<Toggle pressed={showArchived} onPressedChange={setShowArchived}>
  Show archived
</Toggle>`,
    description:
      "Use for an action or view choice that stays on or off, such as Bold or Show archived. Keep the name the same in both states. Wrap an icon-only toggle in a Tooltip with the same words. Use a Switch for a setting that saves when pressed.",
  },
  composition: {
    name: "Toggle",
    item: null,
    children: [],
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
      name: "toggle-filter",
      title: "View filter",
      description: "Use an outline toggle for a choice that changes what a list shows.",
      Preview: ToggleFilter,
      source: requireSource(toggleSources, "./toggle.filter.example.tsx"),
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
          type: '"sm" | "md" | "icon-sm" | "icon"',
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
  ],
}
