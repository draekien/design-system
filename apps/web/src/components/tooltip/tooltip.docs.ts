import type { Tooltip as BaseTooltip } from "@base-ui/react/tooltip"
import type {
  Tooltip,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
} from "@/components/tooltip.tsx"
import {
  type ApiTable,
  type ComponentDocs,
  renderProp,
  requireSource,
  shortcutProp,
} from "../item-docs.ts"
import { TooltipIconButton } from "./tooltip-icon-button.tsx"
import { TooltipMenuTrigger } from "./tooltip-menu-trigger.tsx"
import { TooltipShortcutExample } from "./tooltip-shortcut.tsx"

export const tooltipSources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

const reference = "https://base-ui.com/react/components/tooltip#api-reference"

export const tooltipDocs: ComponentDocs = {
  kind: "component",
  usage: {
    imports: `import { Button } from "@/components/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip"`,
    code: `<Tooltip>
  <TooltipTrigger
    render={<Button variant="ghost" size="icon" aria-label="Peek" aria-keyshortcuts="Space" />}
  >
    <ViewIcon aria-hidden="true" />
  </TooltipTrigger>
  <TooltipContent shortcut="Space">Peek</TooltipContent>
</Tooltip>`,
    description:
      "Put one on every icon-only control. Give the trigger an aria-label with the tooltip's words and aria-keyshortcuts with its key, so screen readers and touch users get both.",
  },
  composition: {
    name: "Tooltip",
    item: null,
    children: [
      { name: "TooltipTrigger", item: null, children: [] },
      {
        name: "TooltipContent",
        item: null,
        children: [{ name: "TooltipShortcut", item: null, children: [] }],
      },
    ],
  },
  examples: [
    {
      name: "tooltip-icon-button",
      title: "Icon button",
      description: "Use when an icon-only button has no key.",
      Preview: TooltipIconButton,
      source: requireSource(tooltipSources, "./tooltip-icon-button.tsx"),
    },
    {
      name: "tooltip-shortcut",
      title: "With a key",
      description: "Use when a key does the same as the button.",
      Preview: TooltipShortcutExample,
      source: requireSource(tooltipSources, "./tooltip-shortcut.tsx"),
    },
    {
      name: "tooltip-menu-trigger",
      title: "Menu trigger",
      description:
        "Use when the button opens a menu; the tooltip stays closed while the menu is open.",
      Preview: TooltipMenuTrigger,
      source: requireSource(tooltipSources, "./tooltip-menu-trigger.tsx"),
    },
  ],
  api: [
    {
      kind: "part",
      name: "Tooltip",
      spreads: { label: "Base UI Tooltip.Root", href: reference },
      props: {} satisfies ApiTable<typeof Tooltip, typeof BaseTooltip.Root>,
    },
    {
      kind: "part",
      name: "TooltipTrigger",
      spreads: { label: "Base UI Tooltip.Trigger", href: reference },
      props: {} satisfies ApiTable<typeof TooltipTrigger, typeof BaseTooltip.Trigger>,
    },
    {
      kind: "part",
      name: "TooltipContent",
      spreads: { label: "Base UI Tooltip.Popup", href: reference },
      props: {
        shortcut: shortcutProp,
      } satisfies ApiTable<typeof TooltipContent, typeof BaseTooltip.Popup>,
    },
    {
      kind: "part",
      name: "TooltipShortcut",
      spreads: { label: "<kbd>", href: null },
      props: {
        keys: { type: "string", required: true, default: null },
        render: renderProp,
      } satisfies ApiTable<typeof TooltipShortcut, "kbd">,
    },
  ],
}
