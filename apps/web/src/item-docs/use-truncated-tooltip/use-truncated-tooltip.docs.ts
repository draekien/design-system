import { type LibDocs, requireSource } from "../item-docs.ts"
import { UseTruncatedTooltipMenu } from "./use-truncated-tooltip.menu.example.tsx"

const sources = import.meta.glob<string>("./*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

export const useTruncatedTooltipDocs: LibDocs = {
  kind: "lib",
  usage: {
    imports: `import { MenuItem } from "@/components/menu"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip"
import { useTruncatedTooltip } from "@/hooks/use-truncated-tooltip"`,
    code: `const truncated = useTruncatedTooltip()

<Tooltip {...truncated.root}>
  <TooltipTrigger render={<MenuItem>{project}</MenuItem>} />
  <TooltipContent side="inline-end" className="max-w-64">
    {project}
  </TooltipContent>
</Tooltip>`,
    description:
      "Use on a menu item whose label can truncate. On a submenu trigger, only keyboard focus shows it, while the submenu is closed.",
  },
  examples: [
    {
      name: "use-truncated-tooltip-menu",
      title: "Long menu items",
      description: "Use where names come from data and can be longer than the menu.",
      Preview: UseTruncatedTooltipMenu,
      source: requireSource(sources, "./use-truncated-tooltip.menu.example.tsx"),
    },
  ],
  api: [
    {
      kind: "function",
      name: "useTruncatedTooltip",
      signature: `useTruncatedTooltip(): TruncatedTooltipProps`,
      description: "Returns root props to spread on Tooltip.",
    },
  ],
}
