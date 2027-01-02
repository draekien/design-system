import type { Popover as BasePopover } from "@base-ui/react/popover"
import type { Tooltip as BaseTooltip } from "@base-ui/react/tooltip"
import type {
  RichTooltip,
  RichTooltipContent,
  RichTooltipDescription,
  RichTooltipTitle,
  RichTooltipTrigger,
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
import { TooltipIconButton } from "./tooltip.icon-button.example.tsx"
import { TooltipMenuTrigger } from "./tooltip.menu-trigger.example.tsx"
import { TooltipRich } from "./tooltip.rich.example.tsx"
import { TooltipShortcutExample } from "./tooltip.shortcut.example.tsx"

export const tooltipSources = import.meta.glob<string>(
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

const reference = "https://base-ui.com/react/components/tooltip#api-reference"
const popoverReference = "https://base-ui.com/react/components/popover#api-reference"

export const tooltipDocs: ComponentDocs = {
  kind: "component",
  summary: [
    {
      term: "Two kinds",
      detail: "Tooltip names a control; RichTooltip holds a title, text and one link",
    },
    {
      term: "Opens",
      detail: "300ms after hover, at once on keyboard focus; a rich one also on press",
    },
    { term: "Key", detail: "shortcut draws the control's key after the words" },
    { term: "Touch", detail: "a tap opens a rich tooltip, never a plain one" },
    { term: "Keyboard focus", detail: "a rich tooltip needs useRichTooltip to open on it" },
    { term: "Position", detail: "4px from its trigger, above it by default" },
  ],
  usage: {
    imports: `import { Button, ButtonMedia } from "@/components/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip"`,
    code: `<Tooltip>
  <TooltipTrigger
    render={<Button variant="ghost" aria-label="Peek" aria-keyshortcuts="Space" />}
  >
    <ButtonMedia>
      <ViewIcon aria-hidden="true" />
    </ButtonMedia>
  </TooltipTrigger>
  <TooltipContent shortcut="Space">Peek</TooltipContent>
</Tooltip>`,
    description:
      "Put one on every icon-only control that runs an action, with an aria-label of its words and aria-keyshortcuts of its key. For a title, text and a link, put RichTooltip with useRichTooltip on a control with no action.",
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
  alsoComposes: [
    {
      name: "RichTooltip",
      item: null,
      children: [
        { name: "RichTooltipTrigger", item: null, children: [] },
        {
          name: "RichTooltipContent",
          item: null,
          children: [
            { name: "RichTooltipTitle", item: null, children: [] },
            { name: "RichTooltipDescription", item: null, children: [] },
          ],
        },
      ],
    },
  ],
  examples: [
    {
      name: "tooltip-icon-button",
      title: "Icon button",
      description: "Use when an icon-only button has no key.",
      Preview: TooltipIconButton,
      source: requireSource(tooltipSources, "./tooltip.icon-button.example.tsx"),
    },
    {
      name: "tooltip-shortcut",
      title: "With a key",
      description: "Use when a key does the same as the button.",
      Preview: TooltipShortcutExample,
      source: requireSource(tooltipSources, "./tooltip.shortcut.example.tsx"),
    },
    {
      name: "tooltip-menu-trigger",
      title: "Menu trigger",
      description:
        "Use when the button opens a menu; the tooltip stays closed while the menu is open.",
      Preview: TooltipMenuTrigger,
      source: requireSource(tooltipSources, "./tooltip.menu-trigger.example.tsx"),
    },
    {
      name: "tooltip-rich",
      title: "Rich",
      description: "Use for a title, text and a link or action; also install use-rich-tooltip.",
      Preview: TooltipRich,
      source: requireSource(tooltipSources, "./tooltip.rich.example.tsx"),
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
        side: {
          type: '"top" | "bottom" | "left" | "right" | "inline-start" | "inline-end"',
          required: false,
          default: '"top"',
        },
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
    {
      kind: "part",
      name: "RichTooltip",
      spreads: { label: "Base UI Popover.Root", href: popoverReference },
      props: {} satisfies ApiTable<typeof RichTooltip, typeof BasePopover.Root>,
    },
    {
      kind: "part",
      name: "RichTooltipTrigger",
      spreads: { label: "Base UI Popover.Trigger", href: popoverReference },
      props: {} satisfies ApiTable<typeof RichTooltipTrigger, typeof BasePopover.Trigger>,
    },
    {
      kind: "part",
      name: "RichTooltipContent",
      spreads: { label: "Base UI Popover.Popup", href: popoverReference },
      props: {
        align: { type: '"start" | "center" | "end"', required: false, default: '"center"' },
        side: { type: '"top" | "bottom" | "left" | "right"', required: false, default: '"top"' },
      } satisfies ApiTable<typeof RichTooltipContent, typeof BasePopover.Popup>,
    },
    {
      kind: "part",
      name: "RichTooltipTitle",
      spreads: { label: "Base UI Popover.Title", href: popoverReference },
      props: {} satisfies ApiTable<typeof RichTooltipTitle, typeof BasePopover.Title>,
    },
    {
      kind: "part",
      name: "RichTooltipDescription",
      spreads: { label: "Base UI Popover.Description", href: popoverReference },
      props: {} satisfies ApiTable<typeof RichTooltipDescription, typeof BasePopover.Description>,
    },
  ],
}
